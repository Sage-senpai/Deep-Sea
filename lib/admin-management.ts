// Admin Management Service

export interface AdminUser {
  id: string
  email: string
  name: string
  role: "super_admin" | "junior_admin"
  permissions: AdminPermission[]
  createdAt: string
  createdBy: string
  status: "active" | "suspended"
  lastLogin?: string
}

export interface AdminPermission {
  module: "users" | "withdrawals" | "deposits" | "messages" | "settings" | "plans" | "admins"
  actions: ("view" | "edit" | "delete" | "approve")[]
}

// Predefined permission sets
export const SUPER_ADMIN_PERMISSIONS: AdminPermission[] = [
  { module: "users", actions: ["view", "edit", "delete"] },
  { module: "withdrawals", actions: ["view", "edit", "approve"] },
  { module: "deposits", actions: ["view", "edit", "approve"] },
  { module: "messages", actions: ["view", "edit"] },
  { module: "settings", actions: ["view", "edit"] },
  { module: "plans", actions: ["view", "edit", "delete"] },
  { module: "admins", actions: ["view", "edit", "delete"] },
]

export const LIMITED_PERMISSIONS: AdminPermission[] = [
  { module: "users", actions: ["view"] },
  { module: "withdrawals", actions: ["view"] },
  { module: "deposits", actions: ["view"] },
  { module: "messages", actions: ["view", "edit"] },
  { module: "settings", actions: ["view"] },
]

export const CUSTOM_PERMISSIONS: AdminPermission[] = [
  { module: "users", actions: ["view", "edit"] },
  { module: "withdrawals", actions: ["view", "approve"] },
  { module: "deposits", actions: ["view"] },
  { module: "messages", actions: ["view", "edit"] },
]

// Mock data storage
let admins: AdminUser[] = [
  {
    id: "admin_1",
    email: "admin@deepsea.com",
    name: "Super Admin",
    role: "super_admin",
    permissions: SUPER_ADMIN_PERMISSIONS,
    createdAt: "2024-01-01T00:00:00.000Z",
    createdBy: "system",
    status: "active",
    lastLogin: new Date().toISOString()
  },
  {
    id: "admin_2",
    email: "support@deepsea.com",
    name: "Support Admin",
    role: "junior_admin",
    permissions: LIMITED_PERMISSIONS,
    createdAt: "2024-06-15T00:00:00.000Z",
    createdBy: "admin_1",
    status: "active",
    lastLogin: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: "admin_3",
    email: "finance@deepsea.com",
    name: "Finance Admin",
    role: "junior_admin",
    permissions: CUSTOM_PERMISSIONS,
    createdAt: "2024-09-20T00:00:00.000Z",
    createdBy: "admin_1",
    status: "active"
  }
]

// Get all admins
export function getAllAdmins(): AdminUser[] {
  return admins.sort((a, b) => {
    if (a.role === "super_admin") return -1
    if (b.role === "super_admin") return 1
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  })
}

// Get admin by email
export function getAdminByEmail(email: string): AdminUser | undefined {
  return admins.find(admin => admin.email === email)
}

// Add new admin
export function addAdmin(
  email: string,
  name: string,
  role: "super_admin" | "junior_admin",
  permissions: AdminPermission[],
  createdBy: string
): AdminUser {
  // Check if admin already exists
  if (getAdminByEmail(email)) {
    throw new Error("Admin with this email already exists")
  }

  const newAdmin: AdminUser = {
    id: `admin_${Date.now()}`,
    email,
    name,
    role,
    permissions,
    createdAt: new Date().toISOString(),
    createdBy,
    status: "active"
  }

  admins.push(newAdmin)
  return newAdmin
}

// Update admin
export function updateAdmin(
  adminId: string,
  updates: Partial<Omit<AdminUser, "id" | "email" | "createdAt" | "createdBy">>
): AdminUser {
  const adminIndex = admins.findIndex(a => a.id === adminId)
  if (adminIndex === -1) {
    throw new Error("Admin not found")
  }

  admins[adminIndex] = {
    ...admins[adminIndex],
    ...updates
  }

  return admins[adminIndex]
}

// Remove admin
export function removeAdmin(adminId: string): boolean {
  const adminIndex = admins.findIndex(a => a.id === adminId)
  if (adminIndex === -1) {
    return false
  }

  // Prevent removing super admin
  if (admins[adminIndex].role === "super_admin") {
    throw new Error("Cannot remove super admin")
  }

  admins.splice(adminIndex, 1)
  return true
}

// Check permission
export function hasPermission(
  admin: AdminUser,
  module: AdminPermission["module"],
  action: "view" | "edit" | "delete" | "approve"
): boolean {
  if (admin.role === "super_admin") return true
  if (admin.status !== "active") return false

  const modulePermission = admin.permissions.find(p => p.module === module)
  return modulePermission ? modulePermission.actions.includes(action) : false
}

// Get permission label
export function getPermissionLabel(permissions: AdminPermission[]): string {
  if (permissions.length === SUPER_ADMIN_PERMISSIONS.length) {
    const hasAll = SUPER_ADMIN_PERMISSIONS.every(sp =>
      permissions.some(p =>
        p.module === sp.module &&
        sp.actions.every(action => p.actions.includes(action))
      )
    )
    if (hasAll) return "Full Access"
  }

  if (permissions.length === LIMITED_PERMISSIONS.length) {
    const matches = LIMITED_PERMISSIONS.every(sp =>
      permissions.some(p =>
        p.module === sp.module &&
        JSON.stringify(p.actions.sort()) === JSON.stringify(sp.actions.sort())
      )
    )
    if (matches) return "Limited Access"
  }

  return "Custom Permissions"
}

// Suspend/Activate admin
export function toggleAdminStatus(adminId: string): AdminUser {
  const admin = admins.find(a => a.id === adminId)
  if (!admin) {
    throw new Error("Admin not found")
  }

  if (admin.role === "super_admin") {
    throw new Error("Cannot suspend super admin")
  }

  admin.status = admin.status === "active" ? "suspended" : "active"
  return admin
}
