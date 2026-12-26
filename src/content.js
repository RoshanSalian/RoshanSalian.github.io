// Mirrors content.md.

const github = 'https://github.com/RoshanSalian'

export const profile = {
  name: 'Roshan Salian',
  role: 'Member of Technical Staff 3 at Nutanix',
  location: 'Bengaluru, India',
  bio: 'I build Python test automation for disaster recovery at Nutanix, and full-stack projects with React and Next.js outside work. M.Tech in Computer Science from NITK Surathkal (2021).',
  github,
  email: 'roshansalian1997@gmail.com',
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

// Logos are in public/tech, from devicon (MIT licence)
export const tech = [
  { name: 'Python', logo: 'python.svg' },
  { name: 'C++', logo: 'cplusplus.svg' },
  { name: 'JavaScript', logo: 'javascript.svg' },
  { name: 'TypeScript', logo: 'typescript.svg' },
  { name: 'Shell', logo: 'bash.svg' },
  { name: 'Node.js', logo: 'nodejs.svg' },
  { name: 'Flask', logo: 'flask.svg' },
  { name: 'React', logo: 'react.svg' },
  { name: 'Next.js', logo: 'nextjs.svg' },
  { name: 'MySQL', logo: 'mysql.svg' },
  { name: 'MongoDB', logo: 'mongodb.svg' },
  { name: 'Docker', logo: 'docker.svg' },
  { name: 'Ansible', logo: 'ansible.svg' },
  { name: 'Linux', logo: 'linux.png' },
  { name: 'vSphere', logo: 'vsphere.svg' },
  { name: 'Git', logo: 'git.svg' },
]

export const practices = [
  'REST APIs',
  'Microservices',
  'Distributed systems',
  'Fault injection',
  'Root-cause debugging',
  'Integration automation',
]

export const contacts = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'LinkedIn', value: 'roshanrameshsalian', href: 'https://www.linkedin.com/in/roshanrameshsalian' },
  { label: 'GitHub', value: 'RoshanSalian', href: github },
  { label: 'X', value: '@roshansalian97', href: 'https://x.com/roshansalian97' },
]

export const quote = {
  text: 'Program testing can be used to show the presence of bugs, but never to show their absence!',
  author: 'Edsger W. Dijkstra',
}
