'use client'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form data:', formData)
    setSubmitted(true)
    
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', projectType: '', message: '' })
      setSubmitted(false)
    }, 5000)
  }

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold mb-6">Contact</h1>
          <p className="text-2xl text-gray-600 max-w-3xl">
            Let's discuss your project
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 px-4 border-t">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20">
            {/* Form */}
            <div>
              <h2 className="text-4xl font-bold mb-8">Get in Touch</h2>
              
              {submitted && (
                <div className="bg-black text-white p-6 mb-8">
                  <p className="font-bold">Thank you for your message!</p>
                  <p className="text-gray-300">We'll respond within 24 hours.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 uppercase tracking-wide">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-0 py-3 border-0 border-b-2 border-gray-300 focus:border-black focus:outline-none transition"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 uppercase tracking-wide">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-0 py-3 border-0 border-b-2 border-gray-300 focus:border-black focus:outline-none transition"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 uppercase tracking-wide">
                    Phone
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full px-0 py-3 border-0 border-b-2 border-gray-300 focus:border-black focus:outline-none transition"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 uppercase tracking-wide">
                    Project Type
                  </label>
                  <select
                    required
                    className="w-full px-0 py-3 border-0 border-b-2 border-gray-300 focus:border-black focus:outline-none transition bg-white"
                    value={formData.projectType}
                    onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                  >
                    <option value="">Select...</option>
                    <option value="commercial">Commercial</option>
                    <option value="residential">Residential</option>
                    <option value="consulting">Consulting</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 uppercase tracking-wide">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    className="w-full px-0 py-3 border-0 border-b-2 border-gray-300 focus:border-black focus:outline-none transition resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-black text-white px-12 py-4 font-semibold hover:bg-gray-800 transition"
                >
                  SEND MESSAGE
                </button>
              </form>
            </div>

            {/* Info */}
            <div>
              <h2 className="text-4xl font-bold mb-8">Information</h2>
              
              <div className="space-y-8">
                <div>
                  <h3 className="text-sm font-semibold mb-2 uppercase tracking-wide text-gray-500">
                    Phone
                  </h3>
                  <a href="tel:8432967438" className="text-2xl font-bold hover:text-gray-600 transition">
                    (843) 296-7438
                  </a>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2 uppercase tracking-wide text-gray-500">
                    Email
                  </h3>
                  <a href="mailto:info@rogersamericanconstruction.com" className="text-2xl font-bold hover:text-gray-600 transition break-all">
                    info@rogersamerican.com
                  </a>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2 uppercase tracking-wide text-gray-500">
                    Location
                  </h3>
                  <p className="text-2xl font-bold">
                    Charleston, SC
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold mb-2 uppercase tracking-wide text-gray-500">
                    Hours
                  </h3>
                  <p className="text-xl">Monday - Friday</p>
                  <p className="text-xl font-bold">7:00 AM - 6:00 PM</p>
                </div>
              </div>

              <div className="mt-16 p-8 bg-black text-white">
                <h3 className="text-2xl font-bold mb-4">Licensed & Insured</h3>
                <p className="text-gray-400 leading-relaxed">
                  Fully licensed, bonded, and insured for your peace of mind. Serving Charleston 
                  for over 25 years.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}