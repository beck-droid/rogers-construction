'use client'
import Link from 'next/link'

export default function Services() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="py-20 px-4 border-b">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">Services</h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Comprehensive construction and consulting services for commercial and residential projects
          </p>
        </div>
      </section>

      {/* Commercial Construction Service */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-6">Commercial Construction</h2>
              <p className="text-lg text-gray-600 mb-6">
                We specialize in commercial upfits, renovations, and new construction. From office spaces to retail locations, we deliver quality craftsmanship on time and within budget.
              </p>
              <ul className="space-y-3 text-lg mb-8">
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span>Office renovations and upfits</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span>Retail and restaurant build-outs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span>Historic property restoration</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span>Mixed-use developments</span>
                </li>
              </ul>
              <Link 
                href="/portfolio" 
                className="inline-block bg-black text-white px-8 py-4 font-bold hover:bg-gray-800 transition"
              >
                VIEW PROJECTS
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="/projects/fermentory-1.jpg" 
                alt="Commercial Construction"
                className="w-full h-64 object-cover"
              />
              <img 
                src="/projects/iop-office-1.jpg" 
                alt="Office Construction"
                className="w-full h-64 object-cover"
              />
              <img 
                src="/projects/60-bull-street-1.jpg" 
                alt="Historic Renovation"
                className="w-full h-64 object-cover col-span-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Consulting Service */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 grid grid-cols-2 gap-4">
              <img 
                src="/projects/81-cannon-1.jpg" 
                alt="Construction Consulting"
                className="w-full h-64 object-cover"
              />
              <img 
                src="/projects/81-cannon-3.jpg" 
                alt="Project Planning"
                className="w-full h-64 object-cover"
              />
              <img 
                src="/projects/60-bull-street-9.jpg" 
                alt="Consulting Services"
                className="w-full h-64 object-cover col-span-2"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-5xl font-bold mb-6">Construction Consulting</h2>
              <p className="text-lg text-gray-600 mb-6">
                Expert guidance for property owners, developers, and investors. We provide comprehensive consulting services to help you make informed decisions throughout your construction project.
              </p>
              <ul className="space-y-3 text-lg mb-8">
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span>Project feasibility analysis</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span>Budget planning and cost estimation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span>Contractor evaluation and selection</span>
                </li>
                <li className="flex items-start">
                  <span className="text-2xl mr-3">✓</span>
                  <span>Project management oversight</span>
                </li>
              </ul>
              <Link 
                href="/contact" 
                className="inline-block bg-black text-white px-8 py-4 font-bold hover:bg-gray-800 transition"
              >
                GET CONSULTATION
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center">Our Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-6xl font-bold text-gray-200 mb-4">01</div>
              <h3 className="text-2xl font-bold mb-3">Consultation</h3>
              <p className="text-gray-600">
                Initial meeting to discuss your vision, requirements, and budget
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-gray-200 mb-4">02</div>
              <h3 className="text-2xl font-bold mb-3">Planning</h3>
              <p className="text-gray-600">
                Detailed project planning, design review, and timeline development
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-gray-200 mb-4">03</div>
              <h3 className="text-2xl font-bold mb-3">Execution</h3>
              <p className="text-gray-600">
                Professional construction with regular updates and quality control
              </p>
            </div>
            <div className="text-center">
              <div className="text-6xl font-bold text-gray-200 mb-4">04</div>
              <h3 className="text-2xl font-bold mb-3">Completion</h3>
              <p className="text-gray-600">
                Final walkthrough, quality assurance, and project handover
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Contact us today for a free consultation and project estimate
          </p>
          <Link 
            href="/contact" 
            className="inline-block bg-white text-black px-12 py-4 font-bold text-lg hover:bg-gray-200 transition"
          >
            GET IN TOUCH
          </Link>
        </div>
      </section>
    </div>
  )
}