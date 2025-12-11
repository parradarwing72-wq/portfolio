'use client'

import { resumeData } from '@/data/resume'
import ScrollAnimation from '@/components/animations/ScrollAnimation'
import { motion } from 'framer-motion'

export default function ProfessionalSummary() {
  return (
    <section
      id="summary"
      className="py-32 px-6 sm:px-8 lg:px-12 bg-black"
    >
      <div className="max-w-5xl mx-auto">
        <ScrollAnimation>
          <h2 className="text-5xl font-bold text-white mb-12 text-center">
            Professional Summary
          </h2>
        </ScrollAnimation>
        <ScrollAnimation delay={0.2}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="bg-gray-900 rounded-lg p-12 shadow-lg border border-gray-800"
          >
            <p className="text-xl text-gray-300 leading-relaxed">
              {resumeData.summary}
            </p>
          </motion.div>
        </ScrollAnimation>
      </div>
    </section>
  )
}

