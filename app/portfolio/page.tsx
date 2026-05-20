'use client'
import React, { useState } from 'react'

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "60 Bull Street",
      category: "Mixed Use",
      description: "Historic property upfit with complete window replacement and refinishing",
      image: "/projects/60-bull-street-1.jpg",
      allImages: [
        "/projects/60-bull-street-1.jpg",
        "/projects/60-bull-street-2.jpg",
        "/projects/60-bull-street-3.jpg",
        "/projects/60-bull-street-4.jpg",
        "/projects/60-bull-street-5.jpg",
        "/projects/60-bull-street-6.jpg",
        "/projects/60-bull-street-7.jpg",
        "/projects/60-bull-street-8.jpg",
        "/projects/60-bull-street-9.jpg",
        "/projects/60-bull-street-10.jpg"
      ]
    },
    {
      id: 2,
      title: "81 Cannon Street",
      category: "Mixed Use",
      description: "Large-scale residential/commercial property featuring two short-term rentals with interior design by Megan Lawson",
      image: "/projects/81-cannon-1.jpg",
      allImages: [
        "/projects/81-cannon-1.jpg",
        "/projects/81-cannon-2.jpg",
        "/projects/81-cannon-3.jpg",
        "/projects/81-cannon-4.jpg",
        "/projects/81-cannon-5.jpg",
        "/projects/81-cannon-6.jpg",
        "/projects/81-cannon-7.jpg",
        "/projects/81-cannon-8.jpg",
        "/projects/81-cannon-9.jpg",
        "/projects/81-cannon-10.jpg",
        "/projects/81-cannon-11.jpg",
        "/projects/81-cannon-12.jpg",
        "/projects/81-cannon-13.jpg"
      ]
    },
    {
      id: 5,
      title: "IOP Arched Office Building",
      category: "Commercial",
      description: "Isle of Palms commercial office renovation",
      image: "/projects/iop-office-1.jpg",
      allImages: [
        "/projects/iop-office-1.jpg",
        "/projects/iop-office-2.jpg",
        "/projects/iop-office-3.jpg"
      ]
    },
    {
      id: 7,
      title: "Charlestowne Fermentory",
      category: "Commercial",
      description: "Restaurant and bar area construction with custom bar build-out",
      image: "/projects/fermentory-1.jpg",
      allImages: [
        "/projects/fermentory-1.jpg",
        "/projects/fermentory-2.jpg",
        "/projects/fermentory-3.jpg"
      ]
    }
  ]

  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  const openProject = (project: typeof projects[0]) => {
    setSelectedProject(project)
    document.body.style.overflow = 'hidden'
  }

  const closeProject = () => {
    setSelectedProject(null)
    document.body.style.overflow = 'auto'
  }

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="py-20 px-4 border-b">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">Projects</h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Explore our portfolio of completed construction projects throughout Charleston
          </p>
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div 
                key={project.id}
                onClick={() => openProject(project)}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden bg-gray-200 mb-4">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      View Project
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-1 group-hover:text-gray-600 transition">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {project.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Screen Gallery Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-white overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={closeProject}
            className="fixed top-8 right-8 z-50 text-4xl text-gray-800 hover:text-gray-600 transition bg-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg"
          >
            ✕
          </button>

          <div className="max-w-7xl mx-auto px-4 py-20">
            {/* Project Title Header */}
            <div className="mb-12 text-center">
              <h2 className="text-5xl md:text-6xl font-bold mb-4">{selectedProject.title}</h2>
              <p className="text-xl text-gray-600">
                {selectedProject.category}
              </p>
            </div>

            {/* Hero Image - Full Width */}
            <div className="mb-8">
              <div className="relative w-full h-[70vh] bg-gray-200">
                <img 
                  src={selectedProject.allImages[0]} 
                  alt={`${selectedProject.title} hero`}
                  className="w-full h-full object-cover"
                />
                {/* Title Overlay on Hero */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-8">
                  <h3 className="text-4xl font-bold text-white">{selectedProject.title}</h3>
                </div>
              </div>
            </div>

            {/* Grid Gallery - Remaining Images */}
            {selectedProject.allImages.length > 1 && (
              <div className="grid md:grid-cols-3 gap-6">
                {selectedProject.allImages.slice(1).map((img: string, idx: number) => (
                  <div key={idx} className="relative bg-gray-200 overflow-hidden">
                    <img 
                      src={img} 
                      alt={`${selectedProject.title} ${idx + 2}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      style={{ aspectRatio: '4/5' }}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Close Button Bottom */}
            <div className="mt-16 text-center">
              <button
                onClick={closeProject}
                className="bg-black text-white px-12 py-4 font-bold text-lg hover:bg-gray-800 transition"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}