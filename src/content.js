// Mirrors content.md. A `todo` value is shown on the page as a visible TODO.

const github = 'https://github.com/RoshanSalian'
const repo = `${github}/RoshanSalian.github.io`

export const profile = {
  name: 'Roshan Salian',
  role: 'Member of Technical Staff at Nutanix',
  location: 'Bangalore, India',
  bio: 'I build test automation frameworks in Python at work, and full-stack projects with React and Next.js outside it. M.Tech from NITK Surathkal (2021) and B.E. from Mumbai University (2019).',
  github,
  // Put the PDF in public/ and set this to '/resume.pdf'
  resume: null,
}

export const experience = [
  {
    company: 'Nutanix',
    role: 'Member of Technical Staff',
    dates: '2024 – Present',
    points: [
      'Develop and maintain automation frameworks for API testing on the data recovery team.',
      'Test the data recovery product and help resolve bugs raised by internal teams.',
    ],
    todo: 'add one measurable result',
  },
  {
    company: 'Dell Technologies',
    role: 'Software Engineer',
    dates: '2021 – 2024',
    points: [
      'Developed and maintained the test framework that verifies VMware ESXi features on Dell servers.',
      'Built internal tools for creating custom ISOs.',
      'Investigated and resolved ODM and customer issues.',
    ],
    todo: 'add one measurable result',
  },
]

export const projects = [
  {
    name: '3D Portfolio',
    summary:
      'An interactive version of this site, with a 3D desk scene, an animated avatar and a globe that spins to Mumbai.',
    tech: ['React', 'Three.js', 'Tailwind CSS'],
    source: `${repo}/tree/3d`,
  },
  {
    name: 'Hangman',
    summary:
      'A keyboard-controlled word guessing game with an SVG figure, written without a framework.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    source: `${repo}/tree/v1/hangman`,
  },
]

export const skills = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'TypeScript', 'C++'] },
  { group: 'Web', items: ['React', 'Next.js', 'Tailwind CSS', 'Three.js', 'HTML', 'CSS'] },
  { group: 'Testing', items: ['API testing', 'Test automation frameworks', 'VMware ESXi'] },
]

export const contacts = [
  {
    label: 'Email',
    value: 'roshan2salian1997@gmail.com',
    href: 'mailto:roshan2salian1997@gmail.com',
  },
  {
    label: 'LinkedIn',
    value: 'roshanrameshsalian',
    href: 'https://www.linkedin.com/in/roshanrameshsalian',
  },
  { label: 'GitHub', value: 'RoshanSalian', href: github },
]
