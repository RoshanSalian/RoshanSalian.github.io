// Mirrors content.md.

const github = 'https://github.com/RoshanSalian'

export const profile = {
  name: 'Roshan Salian',
  role: 'Member of Technical Staff 3 at Nutanix',
  location: 'Bengaluru, India',
  bio: 'I build Python test automation for disaster recovery at Nutanix, and full-stack projects with React and Next.js outside work. M.Tech in Computer Science from NITK Surathkal (2021).',
  github,
  resume: '/Roshan-Salian-Resume.pdf',
}

export const experience = [
  {
    company: 'Nutanix',
    role: 'Member of Technical Staff 3, Disaster Recovery',
    dates: 'Jan 2024 – Present',
    points: [
      'Built and maintain a Python automation suite of 50+ integration scenarios for the Disaster Recovery API migration from v3 to v4.',
      'Resolved a regression that had been stuck at a 0% pass rate for 2 years.',
      'Built a Python tool that automates bug reproduction, from multi-node setup to capturing diagnostic logs.',
      'Designed integration and fault-injection harnesses to validate distributed services during an architecture migration.',
    ],
  },
  {
    company: 'Dell Technologies',
    role: 'Software Engineer 2',
    dates: 'Aug 2021 – Jan 2024',
    points: [
      'Built a Python automation framework that validates VMware vSphere Hypervisor configurations on Dell servers.',
      'Automated custom OS image creation with Ansible and Docker, cutting manual build time by 50%+.',
      'Debugged and resolved hypervisor and interoperability defects raised by internal teams, ODMs and customers.',
    ],
  },
]

export const projects = [
  {
    name: '3D Portfolio',
    summary:
      'An interactive version of this site, with a 3D desk scene, an animated avatar and a globe that spins to Mumbai.',
    tech: ['React', 'Three.js', 'Tailwind CSS'],
    source: `${github}/RoshanSalian.github.io/tree/3d`,
  },
  {
    name: 'Eifel Retransmission Timer',
    summary:
      'The Eifel retransmission timeout algorithm, implemented on the NS-3 network simulator. It improved retransmission responsiveness over baseline TCP Lite under simulated packet drops.',
    tech: ['C++', 'NS-3'],
  },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'C++', 'JavaScript', 'TypeScript', 'Shell scripting'] },
  {
    group: 'Backend and web',
    items: ['REST APIs', 'Microservices', 'Node.js', 'Flask', 'React', 'Next.js'],
  },
  {
    group: 'Data and infra',
    items: ['MySQL', 'MongoDB', 'Docker', 'Ansible', 'Linux', 'VMware vSphere', 'Git'],
  },
  {
    group: 'Reliability',
    items: ['Distributed systems', 'Fault injection', 'Root-cause debugging', 'Integration automation'],
  },
]

export const contacts = [
  {
    label: 'Email',
    value: 'roshansalian1997@gmail.com',
    href: 'mailto:roshansalian1997@gmail.com',
  },
  {
    label: 'LinkedIn',
    value: 'roshanrameshsalian',
    href: 'https://www.linkedin.com/in/roshanrameshsalian',
  },
  { label: 'GitHub', value: 'RoshanSalian', href: github },
]
