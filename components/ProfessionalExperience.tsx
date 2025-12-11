'use client'

import { resumeData } from '@/data/resume'
import ScrollAnimation from '@/components/animations/ScrollAnimation'
import StaggerContainer from '@/components/animations/StaggerContainer'
import StaggerItem from '@/components/animations/StaggerItem'
import { motion } from 'framer-motion'

export default function ProfessionalExperience() {
  const { experience } = resumeData

  // Extract all projects from experience entries
  const allProjects = experience.flatMap((exp) =>
    exp.projects.map((project) => ({
      ...project,
      company: exp.company,
      position: exp.position,
      period: exp.period,
      achievements: exp.achievements,
    }))
  )

  return (
    <section
      id="projects"
      className="py-32 px-6 sm:px-8 lg:px-12 bg-black"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollAnimation>
          <h2 className="text-5xl font-bold text-white mb-16 text-center">
            Projects
          </h2>
        </ScrollAnimation>
        <StaggerContainer className="space-y-12">
          {allProjects.map((project, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-900 rounded-lg p-12 shadow-lg hover:shadow-xl transition-shadow border border-gray-800"
              >
                <div className="mb-8">
                  <h3 className="text-3xl font-bold text-white mb-4">
                    {project.name}
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <p className="text-xl text-primary-400 font-semibold">
                        {project.company}
                      </p>
                      <p className="text-base text-gray-400 mt-2">
                        {project.position}
                      </p>
                    </div>
                    <p className="text-gray-400 font-medium text-base">
                      {project.period}
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-200 mb-4">
                      Project Details
                    </h4>
                    <ul className="space-y-3">
                      {project.description.map((desc, descIndex) => (
                        <li
                          key={descIndex}
                          className="text-gray-300 flex items-start"
                        >
                          <span className="text-primary-400 mr-2 mt-1 flex-shrink-0">▸</span>
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {project.achievements && project.achievements.length > 0 && (
                    <div className="mt-8 pt-8 border-t border-gray-700">
                      <h4 className="text-lg font-semibold text-gray-200 mb-4">
                        Key Achievements
                      </h4>
                      <ul className="space-y-3">
                        {project.achievements.map((achievement, achIndex) => (
                          <li
                            key={achIndex}
                            className="text-gray-300 flex items-start"
                          >
                            <span className="text-green-400 mr-2 mt-1 flex-shrink-0">✓</span>
                            <span className="font-medium">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

