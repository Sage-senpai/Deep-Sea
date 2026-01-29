"use client"

import { Shield, Lock, Smartphone, FileText } from "lucide-react"
import type { Language } from "@/lib/translations"
import { translations } from "@/lib/translations"

interface SecurityFeaturesProps {
  language?: Language
}

export default function SecurityFeatures({ language = "en" }: SecurityFeaturesProps) {
  const t = translations[language]

  const features = [
    {
      icon: Lock,
      title: t.security.features.encryption,
      description: t.security.features.encryptionDesc,
    },
    {
      icon: Shield,
      title: t.security.features.coldStorage,
      description: t.security.features.coldStorageDesc,
    },
    {
      icon: Smartphone,
      title: t.security.features.twofa,
      description: t.security.features.twofaDesc,
    },
    {
      icon: FileText,
      title: t.security.features.insurance,
      description: t.security.features.insuranceDesc,
    },
  ]

  const certifications = [
    { name: "SOC 2 Type II", icon: "🛡️" },
    { name: "ISO 27001", icon: "🛡️" },
    { name: "PCI DSS", icon: "🛡️" },
    { name: "GDPR", icon: "🛡️" },
  ]

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t.security.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">{t.security.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="flex gap-4">
                <div className="flex-shrink-0">
                  <Icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {certifications.map((cert) => (
            <div key={cert.name} className="bg-card border border-border rounded-lg p-6 text-center">
              <p className="text-2xl mb-2">{cert.icon}</p>
              <p className="font-semibold text-sm">{cert.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
