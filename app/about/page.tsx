export default function About() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold mb-6">About Us</h1>
          <p className="text-2xl text-gray-600 max-w-3xl">
            Building Charleston's future with 25+ years of trusted experience
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 border-t">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Built on Reputation
          </h2>
          <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
            <p>
              Working in Charleston for over 25 years, Rogers American Construction has grown from a small 
              local contractor to one of Charleston's most trusted construction companies.
            </p>
            <p>
              Our journey has been built on a simple principle: deliver exceptional quality 
              and treat every client like family. From our first residential project to today's 
              large-scale commercial developments, our commitment to excellence has never wavered.
            </p>
            <p>
              We've built our reputation one satisfied customer at a time, and that reputation 
              is something we protect with every nail we drive and every foundation we pour.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-32 px-4 border-t">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold mb-20 text-center">
            Our Values
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center text-2xl font-bold mb-6">
                01
              </div>
              <h3 className="text-2xl font-bold mb-4">Integrity</h3>
              <p className="text-gray-600 leading-relaxed">
                We conduct business with honesty and transparency, always doing what's right 
                for our clients.
              </p>
            </div>

            <div>
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center text-2xl font-bold mb-6">
                02
              </div>
              <h3 className="text-2xl font-bold mb-4">Quality</h3>
              <p className="text-gray-600 leading-relaxed">
                We never compromise on quality. Every project receives our full attention 
                and expertise.
              </p>
            </div>

            <div>
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center text-2xl font-bold mb-6">
                03
              </div>
              <h3 className="text-2xl font-bold mb-4">Safety</h3>
              <p className="text-gray-600 leading-relaxed">
                Safety is paramount. We maintain the highest safety standards on every 
                job site.
              </p>
            </div>

            <div>
              <div className="w-16 h-16 bg-black text-white flex items-center justify-center text-2xl font-bold mb-6">
                04
              </div>
              <h3 className="text-2xl font-bold mb-4">Community</h3>
              <p className="text-gray-600 leading-relaxed">
                Charleston is our home. We're proud to give back to the community that has 
                supported us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-32 px-4 bg-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 text-center">
            <div>
              <div className="text-7xl font-bold mb-4">25+</div>
              <div className="text-xl text-gray-400">Years of Excellence</div>
            </div>
            <div>
              <div className="text-7xl font-bold mb-4">100%</div>
              <div className="text-xl text-gray-400">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}