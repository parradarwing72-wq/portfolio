'use client'

import { resumeData } from '@/data/resume'
import ScrollAnimation from '@/components/animations/ScrollAnimation'
import StaggerContainer from '@/components/animations/StaggerContainer'
import StaggerItem from '@/components/animations/StaggerItem'
import { motion } from 'framer-motion'

export default function Education() {
  const { education, certifications } = resumeData

  return (
    <section
      id="education"
      className="py-32 px-6 sm:px-8 lg:px-12 bg-black"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollAnimation>
          <h2 className="text-5xl font-bold text-white mb-16 text-center">
            Education & Certifications
          </h2>
        </ScrollAnimation>
        <StaggerContainer className="space-y-12">
          <StaggerItem>
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-900 rounded-lg p-12 shadow-lg border border-gray-800"
            >
            <h3 className="text-3xl font-bold text-white mb-4">
              {education.degree}
            </h3>
            <p className="text-2xl text-primary-400 font-semibold mb-2">
              {education.institution}
            </p>
              <p className="text-xl text-gray-300">{education.year}</p>
            </motion.div>
          </StaggerItem>

          {certifications.length > 0 && (
            <StaggerItem>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-900 rounded-lg p-12 shadow-lg border border-gray-800"
              >
              <h3 className="text-3xl font-bold text-white mb-8">
                Certifications
              </h3>
              <ul className="space-y-4">
                {certifications.map((cert, index) => (
                  <li
                    key={index}
                    className="text-gray-300 flex items-start"
                  >
                    <span className="text-primary-400 mr-4 mt-1">
                      <svg
                        className="w-7 h-7"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                        />
                      </svg>
                    </span>
                    <span className="text-xl">{cert}</span>
                  </li>
                ))}
              </ul>
              </motion.div>
            </StaggerItem>
          )}
        </StaggerContainer>
      </div>
    </section>
  )
}

