'use client'

interface SkillIconProps {
  skill: string
  className?: string
  color?: string
}

export default function SkillIcon({ skill, className = 'w-5 h-5', color }: SkillIconProps) {
  const skillLower = skill.toLowerCase()
  const iconColor = color || 'currentColor'
  
  // Go (Golang)
  if (skillLower.includes('go') || skillLower.includes('golang')) {
    return (
      <svg className={className} fill={iconColor} viewBox="0 0 24 24">
        <path d="M15.309 0L12.001 1.75 8.691 0l-3.31 1.75v3.5L1.071 7.5v8.5l4.31 2.25v3.5L8.691 24l3.31-1.75 3.309 1.75 3.31-1.75v-3.5L22.929 16V7.5l-4.31-2.25V1.75L15.309 0zm-.618 1.5l-2.69 1.42-2.691-1.42-2.69 1.42v2.84l-2.5 1.33v7.34l2.5 1.33v2.84l2.69 1.42 2.691-1.42 2.69 1.42v-2.84l2.5-1.33V7.59l-2.5-1.33V3.42L14.691 1.5zM12 4.5c2.481 0 4.5 2.019 4.5 4.5S14.481 13.5 12 13.5 7.5 11.481 7.5 9 9.519 4.5 12 4.5zm0 1.5c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z"/>
      </svg>
    )
  }
  
  // Python
  if (skillLower.includes('python')) {
    return (
      <svg className={className} fill={iconColor} viewBox="0 0 24 24">
        <path d="M14.38 2.58c-.8-.15-1.57-.2-2.38-.2s-1.58.05-2.38.2c-2.4.45-2.7 1.15-2.7 2.35v1.85h10V4.93c0-1.2-.3-1.9-2.7-2.35zM9.5 1.43c.5-.05 1-.08 1.5-.08s1 .03 1.5.08c1.8.33 2.25.75 2.5 1.5h-8c.25-.75.7-1.17 2.5-1.5zm-5.2 3.5c-.45 0-.8.35-.8.8v1.85h6v-.75c0-.55.45-1 1-1h5c.55 0 1 .45 1 1v.75h6V5.73c0-.45-.35-.8-.8-.8-.05 0-.1 0-.15.05C17.18 5.08 16.83 5 16.5 5H15v1.5c0 .28-.22.5-.5.5h-5c-.28 0-.5-.22-.5-.5V5H7.5c-.33 0-.68.08-1.05.13-.05 0-.1-.05-.15-.05zM3.3 7.93v8.34c0 1.2.3 1.9 2.7 2.35.8.15 1.57.2 2.38.2s1.58-.05 2.38-.2c2.4-.45 2.7-1.15 2.7-2.35v-1.85H4.5v1.5c0 .28-.22.5-.5.5s-.5-.22-.5-.5v-8.5c0-.28.22-.5.5-.5s.5.22.5.5v.51H14.5v-.51c0-.28.22-.5.5-.5s.5.22.5.5v8.5c0 .28-.22.5-.5.5s-.5-.22-.5-.5v-1.5H3.3zm1.2 0h10v8.34c0 .45.35.8.8.8.05 0 .1 0 .15-.05.37-.05.72-.13 1.05-.13H15v-1.5c0-.28.22-.5.5-.5h5c.28 0 .5.22.5.5V15h1.5c.33 0 .68-.08 1.05-.13.05 0 .1.05.15.05.45 0 .8-.35.8-.8V7.93c0-.45-.35-.8-.8-.8-.05 0-.1 0-.15.05-.37.05-.72.13-1.05.13H19V8.5c0 .28-.22.5-.5.5h-5c-.28 0-.5-.22-.5-.5V7.93H4.5zm5.5 2.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm5 0c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/>
      </svg>
    )
  }
  
  // JavaScript
  if (skillLower.includes('javascript') || skillLower.includes('js')) {
    return (
      <svg className={className} fill={iconColor} viewBox="0 0 24 24">
        <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z"/>
      </svg>
    )
  }
  
  // PostgreSQL - Database icon
  if (skillLower.includes('postgresql') || skillLower.includes('postgres')) {
    return (
      <svg className={className} fill="none" stroke={iconColor} strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/>
      </svg>
    )
  }
  
  // MongoDB - Database icon
  if (skillLower.includes('mongodb') || skillLower.includes('mongo')) {
    return (
      <svg className={className} fill="none" stroke={iconColor} strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/>
      </svg>
    )
  }
  
  // Redis - Key icon
  if (skillLower.includes('redis')) {
    return (
      <svg className={className} fill="none" stroke={iconColor} strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>
      </svg>
    )
  }
  
  // Docker
  if (skillLower.includes('docker')) {
    return (
      <svg className={className} fill={iconColor} viewBox="0 0 24 24">
        <path d="M13.983 17.418l.795 5.239-1.87.381-.796-5.236-1.266 1.265-1.899-1.9 1.9-1.898-1.265-1.266-5.238.795-.38-1.869 5.239-.795L4.583 6.05l1.9 1.899-.382-1.87 1.265-.796L3.52 2.782l1.9 1.9-.796-1.265 1.87-.38.795 5.238 1.265-1.265 1.9 1.899-1.899 1.9 1.265-1.266 5.238-.795.38 1.87-5.238.795 1.265 1.265 1.9-1.9 1.898 1.9 1.266-1.265.795-5.238 1.87.38-.795 5.239-1.265-1.265-1.899-1.9 1.9-1.898 1.265 1.266 5.238-.795.38 1.869-5.239.795 1.266 1.265 1.899-1.9 1.9 1.9-1.265 1.266z"/>
      </svg>
    )
  }
  
  // Kubernetes
  if (skillLower.includes('kubernetes') || skillLower.includes('k8s')) {
    return (
      <svg className={className} fill={iconColor} viewBox="0 0 24 24">
        <path d="M12 0L1.608 4v6c0 6.628 5.372 12 12 12s12-5.372 12-12V4L12 0zm0 2.18l9 3.24v5.58c0 5.543-4.457 10-10 10S2 16.543 2 11V5.42l10-3.24zm0 1.64L3 7.2v3.8c0 4.982 4.018 9 9 9s9-4.018 9-9V7.2l-9-3.38zm0 1.8l7 2.52v2.48c0 3.866-3.134 7-7 7s-7-3.134-7-7v-2.48l7-2.52z"/>
      </svg>
    )
  }
  
  // AWS - Cloud icon
  if (skillLower.includes('aws')) {
    return (
      <svg className={className} fill={iconColor} viewBox="0 0 24 24">
        <path d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
      </svg>
    )
  }
  
  // Azure - Cloud icon
  if (skillLower.includes('azure')) {
    return (
      <svg className={className} fill={iconColor} viewBox="0 0 24 24">
        <path d="M13.5 2c-2.76 0-5 2.24-5 5 0 .89.23 1.73.64 2.45-.41.22-.8.48-1.14.78C6.5 9.5 5.5 10.5 5.5 12c0 1.38 1.12 2.5 2.5 2.5h9c1.38 0 2.5-1.12 2.5-2.5 0-1.5-1-2.5-2.5-2.5-.34 0-.73.06-1.14.28C15.27 8.73 15.5 7.89 15.5 7c0-2.76-2.24-5-5-5z"/>
      </svg>
    )
  }
  
  // Microservices
  if (skillLower.includes('microservice') || skillLower.includes('micro-services')) {
    return (
      <svg className={className} fill="none" stroke={iconColor} strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>
      </svg>
    )
  }
  
  // gRPC - Network/API icon
  if (skillLower.includes('grpc')) {
    return (
      <svg className={className} fill="none" stroke={iconColor} strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
      </svg>
    )
  }
  
  // Default icon
  return (
    <svg className={className} fill="none" stroke={iconColor} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
    </svg>
  )
}
