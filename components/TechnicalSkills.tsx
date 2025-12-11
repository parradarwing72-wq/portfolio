'use client'

import ScrollAnimation from '@/components/animations/ScrollAnimation'
import SkillIcon from '@/components/SkillIcon'

export default function TechnicalSkills() {
  // Select key skills from resume data for display with colors
  const skills = [
    { name: 'Go (Golang)', color: '#00ADD8' },
    { name: 'Python', color: '#3776AB' },
    { name: 'JavaScript', color: '#F7DF1E' },
    { name: 'PostgreSQL', color: '#336791' },
    { name: 'MongoDB', color: '#47A248' },
    { name: 'Redis', color: '#DC382D' },
    { name: 'Docker', color: '#2496ED' },
    { name: 'Kubernetes', color: '#326CE5' },
    { name: 'AWS', color: '#FF9900' },
    { name: 'Azure', color: '#0078D4' },
    { name: 'Microservices', color: '#6B7280' },
    { name: 'gRPC', color: '#244C5A' },
  ]

  return (
    <section
      id="skills"
      className="py-32 px-6 sm:px-8 lg:px-12 bg-black"
    >
      <div className="max-w-7xl mx-auto">
        <ScrollAnimation>
          <h2 className="text-5xl font-bold text-white mb-16 text-center">
            Technical Skills
          </h2>
        </ScrollAnimation>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center"
            >
              <div className="mb-4 flex items-center justify-center h-32 w-32 p-4 rounded-lg hover:scale-110 transition-transform duration-300">
                <SkillIcon skill={skill.name} className="w-full h-full" color={skill.color} />
              </div>
              <span className="text-white text-sm font-medium text-center">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

