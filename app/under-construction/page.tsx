export default function UnderConstruction() {
  const activeProjects = [
    {
      id: 1,
      title: "Poinsett Street Freedman's Cottage",
      category: "Residential",
      location: "Charleston, SC",
      year: "2024",
      description: "Historic renovation of a rare Freedman's Cottage, preserving an important piece of Charleston's post-Civil War history. These cottages were built by and for formerly enslaved people during Reconstruction, representing self-determination and community building in the face of adversity.",
      historicalContext: "Freedman's Cottages are significant examples of vernacular architecture from the Reconstruction era (1865-1877). Built by freed African Americans, these modest homes symbolized independence and home ownership - fundamental aspirations denied during slavery. This particular cottage on Poinsett Street stands as a testament to Charleston's African American heritage and the resilience of the Freedman community.",
      scope: [
        "Structural stabilization and foundation repair",
        "Historic window restoration and preservation",
        "Original wood siding repair and refinishing",
        "Period-appropriate interior restoration",
        "Modern systems integration while maintaining historic character",
        "Documentation for historic preservation records"
      ],
      estimatedCompletion: "Fall 2026",
      images: [
        "/projects/poinsett-1.jpg",
        "/projects/poinsett-2.jpg",
        "/projects/poinsett-3.jpg",
        "/projects/poinsett-4.jpg",
        "/projects/poinsett-5.jpg"
      ]
    }
  ]

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-6xl animate-pulse">🚧</span>
            <h1 className="text-6xl md:text-8xl font-bold">Under Construction</h1>
          </div>
          <p className="text-2xl text-gray-600 max-w-3xl">
            Preserving Charleston's heritage, one project at a time
          </p>
        </div>
      </section>

      {/* Active Projects */}
      <section className="px-4 pb-32 border-t">
        <div className="max-w-7xl mx-auto pt-20">
          <h2 className="text-4xl font-bold mb-12">Active Historic Preservation</h2>

          <div className="space-y-16">
            {activeProjects.map((project) => (
              <div key={project.id}>
                {/* Project Header */}
                <div className="mb-12">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-amber-500 text-black px-4 py-2 text-sm font-bold uppercase">
                      {project.category}
                    </span>
                    <span className="bg-black text-white px-4 py-2 text-sm font-bold uppercase">
                      HISTORIC RENOVATION
                    </span>
                  </div>

                  <h3 className="text-5xl font-bold mb-4">{project.title}</h3>
                  <p className="text-xl text-gray-600">{project.location}</p>
                </div>

                {/* Main Image */}
                <div className="h-[600px] bg-gray-200 mb-12 relative overflow-hidden">
                  <img 
                    src={project.images[0]} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/80 text-white p-6">
                    <p className="text-sm font-semibold uppercase tracking-wide mb-1">
                      Expected Completion
                    </p>
                    <p className="text-2xl font-bold">{project.estimatedCompletion}</p>
                  </div>
                </div>

                {/* Project Description */}
                <div className="grid md:grid-cols-2 gap-12 mb-12">
                  <div>
                    <h4 className="text-2xl font-bold mb-4">About This Project</h4>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-2xl font-bold mb-4">Historical Significance</h4>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      {project.historicalContext}
                    </p>
                  </div>
                </div>

                {/* Scope of Work */}
                <div className="bg-gray-50 p-8 mb-12">
                  <h4 className="text-2xl font-bold mb-6">Scope of Work</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {project.scope.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <span className="text-amber-500 text-xl mt-1">✓</span>
                        <p className="text-gray-700">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Additional Images */}
                {project.images.length > 1 && (
                  <div>
                    <h4 className="text-2xl font-bold mb-6">Project Photos</h4>
                    <div className="grid md:grid-cols-3 gap-6">
                      {project.images.slice(1).map((img, idx) => (
                        <div key={idx} className="h-64 bg-gray-200 overflow-hidden">
                          <img 
                            src={img} 
                            alt={`${project.title} ${idx + 2}`}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Context Banner */}
      <section className="py-20 px-4 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-6">Preserving Charleston's History</h3>
          <p className="text-xl text-gray-300 leading-relaxed">
            We are honored to restore this important piece of Charleston's African American heritage. 
            Freedman's Cottages represent resilience, hope, and the pursuit of the American dream during 
            one of our nation's most transformative periods. This project combines modern craftsmanship 
            with deep respect for historical authenticity.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 border-t">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-6xl font-bold mb-2">{activeProjects.length}</div>
              <div className="text-xl text-gray-600">Active Preservation Project</div>
            </div>
            <div>
              <div className="text-6xl font-bold mb-2">25+</div>
              <div className="text-xl text-gray-600">Years Experience</div>
            </div>
            <div>
              <div className="text-6xl font-bold mb-2">1865</div>
              <div className="text-xl text-gray-600">Reconstruction Era</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}