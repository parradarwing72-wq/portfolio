'use client'

import { resumeData } from '@/data/resume'
import ScrollAnimation from '@/components/animations/ScrollAnimation'
import StaggerContainer from '@/components/animations/StaggerContainer'
import StaggerItem from '@/components/animations/StaggerItem'
import { motion } from 'framer-motion'

export default function ProjectHighlights() {
  return (
    <section className="py-32 px-6 sm:px-8 lg:px-12 bg-black">
      <div className="max-w-6xl mx-auto">
        <ScrollAnimation>
          <h2 className="text-5xl font-bold text-white mb-16 text-center">
            Key Project Highlights
          </h2>
        </ScrollAnimation>
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resumeData.projectHighlights.map((highlight, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-900 rounded-lg p-10 shadow-md hover:shadow-xl transition-shadow border-l-4 border-primary-500 border border-gray-800"
              >
                <p className="text-xl text-gray-300 leading-relaxed">{highlight}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}

