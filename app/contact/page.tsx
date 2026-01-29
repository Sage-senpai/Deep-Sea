"use client"

import type React from "react"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useState } from "react"
import type { Language } from "@/lib/translations"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
  const [language, setLanguage] = useState<Language>("en")
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prevState) => ({ ...prevState, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here
    console.log("Form submitted:", formData)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar language={language} onLanguageChange={setLanguage} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-muted-foreground">Get in touch with our team for support and inquiries.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="bg-card border-border p-8 text-center">
            <Mail className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Email</h3>
            <p className="text-muted-foreground">support@deepsea.com</p>
          </Card>
          <Card className="bg-card border-border p-8 text-center">
            <Phone className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Phone</h3>
            <p className="text-muted-foreground">+1 (800) 555-0123</p>
          </Card>
          <Card className="bg-card border-border p-8 text-center">
            <MapPin className="w-12 h-12 text-accent mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Address</h3>
            <p className="text-muted-foreground">San Francisco, CA 94105</p>
          </Card>
        </div>

        <Card className="bg-card border-border p-8 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-semibold mb-2">Name</label>
              <input
                type="text"
                placeholder="Your name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full bg-secondary border border-border rounded-lg px-4 py-2 focus:border-accent outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full bg-secondary border border-border rounded-lg px-4 py-2 focus:border-accent outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Subject</label>
              <input
                type="text"
                placeholder="Subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                className="w-full bg-secondary border border-border rounded-lg px-4 py-2 focus:border-accent outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Message</label>
              <textarea
                placeholder="Your message"
                rows={5}
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                className="w-full bg-secondary border border-border rounded-lg px-4 py-2 focus:border-accent outline-none transition resize-none"
              />
            </div>
            <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
              Send Message
            </Button>
          </form>
        </Card>
      </div>

      <Footer language={language} />
    </div>
  )
}
