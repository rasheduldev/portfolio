import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { projectsData } from '../data/projects'

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-18 sm:scroll-mt-20 py-10 sm:py-14 lg:py-16 relative bg-[#F7F5EF]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="projects-heading"
          title="Selected Projects"
          description="Full-stack web applications featuring responsive frontends, RESTful backend APIs, databases, authentication, and third-party integrations."
        />

        {/* Responsive Grid: 3 columns on wide screens, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
