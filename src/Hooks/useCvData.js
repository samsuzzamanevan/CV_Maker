const defaults = {
  Name: 'Your Name',
  Jobtitle: 'Front-end Developer',
  Email: 'you@example.com',
  Phone: '+880 1XXX-XXXXXX',
  Address: 'Dhaka, Bangladesh',
  Github: 'github.com/yourusername',
  Profile: 'Developer who builds clear, fast and accessible websites.',
  Job: 'Front-end Developer',
  Company: '[Company]',
  Period: '2024 – Present',
  Description: 'Built reusable UI components and improved page speed.',
  Degree: 'BSc in Computer Science',
  School: '[University Name]',
  ScPeriod: '2018 – 2022',
  Project: 'Portfolio website',
  ProjectDes: 'A responsive portfolio project.',
  Skills: 'HTML & CSS, JavaScript, React, Node.js, Git',
  Languages: 'Bangla, English',
}

function useCvData() {
  const stored = JSON.parse(localStorage.getItem('info')) || {}

  return Object.fromEntries(
    Object.entries(defaults).map(([key, fallback]) => [key, stored[key] || fallback]),
  )
}

export default useCvData
