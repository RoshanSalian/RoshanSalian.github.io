// Mirrors content.md.

const github = 'https://github.com/RoshanSalian'

export const profile = {
  name: 'Roshan Salian',
  role: 'Software Engineer',
  location: 'Bengaluru, India',
  company: 'Nutanix',
  bio: 'Software engineer focused on backend and distributed systems. At Nutanix, I build Python tooling for disaster recovery services. M.Tech in CSE, NITK.',
  github,
  email: 'roshansalian1997@gmail.com',
  resume: '/Roshan-Salian-Resume.pdf',
}

// Logos are in public/tech, from Simple Icons (CC0) and devicon (MIT)
export const tech = [
  { name: 'Python', logo: 'python.svg' },
  { name: 'C++', logo: 'cplusplus.svg' },
  { name: 'Flask', logo: 'flask.svg' },
  { name: 'MySQL', logo: 'mysql.svg' },
  { name: 'MongoDB', logo: 'mongodb.svg' },
  { name: 'Docker', logo: 'docker.png' },
  { name: 'Linux', logo: 'linux.svg' },
  { name: 'Git', logo: 'git.svg' },
  { name: 'Postman', logo: 'postman.svg' },
  { name: 'Claude Code', logo: 'claude-code.svg' },
]

export const experience = [
  {
    org: 'Nutanix',
    role: 'Member of Technical Staff 3 · Disaster Recovery team',
    dates: 'Jan 2024 – Present',
    points: [
      'Built a Python tool that automates bug reproduction, from multi-node setup to log capture.',
      'Built fault-injection harnesses to check distributed services during an architecture migration.',
      'Fixed a regression that had been stuck at a 0% pass rate for 2 years.',
      'Wrote 50+ Python integration scenarios for the Disaster Recovery API migration from v3 to v4.',
    ],
  },
  {
    org: 'Dell Technologies',
    role: 'Software Engineer 2 · Hypervisor Engineering team',
    dates: 'Aug 2021 – Jan 2024',
    points: [
      'Built a Python automation framework that validates VMware vSphere Hypervisor configurations on Dell servers.',
      'Automated custom OS image creation with Ansible and Docker, cutting manual build time by 50%+.',
      'Debugged and resolved hypervisor and interoperability defects raised by internal teams, ODMs and customers.',
    ],
  },
]

export const education = [
  {
    org: 'National Institute of Technology Karnataka (NITK)',
    role: 'M.Tech in Computer Science and Engineering',
    dates: '2019 – 2021',
    points: ['CGPA: 9.11 / 10'],
  },
  {
    org: 'Mumbai University',
    role: 'B.E. in Computer Science and Engineering',
    dates: '2015 – 2019',
    points: ['CGPA: 8.87 / 10'],
  },
]

export const projects = [
  {
    name: 'Eifel Retransmission Timer',
    summary:
      'The Eifel retransmission timeout algorithm, implemented on the NS-3 network simulator. It improved retransmission responsiveness over baseline TCP Lite under simulated packet drops.',
    tech: ['C++', 'NS-3'],
  },
  {
    name: 'Image Deblurring with a GAN',
    summary:
      'Built a generative adversarial network in Google Colab, based on the DeblurGAN approach, to restore sharp images from motion blurred inputs.',
    tech: ['Python', 'TensorFlow'],
  },
]

export const contacts = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'LinkedIn', value: 'roshanrameshsalian', href: 'https://www.linkedin.com/in/roshanrameshsalian' },
  { label: 'GitHub', value: 'RoshanSalian', href: github },
  { label: 'X', value: '@roshansalian97', href: 'https://x.com/roshansalian97' },
]
