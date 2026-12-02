
/**
 * ------------------------------------------------------------------
 * PERSONAL INFORMATION — edit this file to update the whole site.
 * ------------------------------------------------------------------
 */

export const profile = {
  name: 'Sumina Gaha',
  initials: 'SG',
  title: 'Aspiring Full-Stack Developer',
  fullTitle: 'Aspiring Full-Stack Web Developer',
  location: 'Nepal',
  degree: 'BSc CSIT',
  degreeLong: 'Bachelor of Science in Computer Science and Information Technology',
  focus: 'MERN Stack Development',
  availability: 'Open to internships & entry-level roles',
  tagline: 'Building practical, user-friendly web applications — one project at a time.',

  heroIntro:
    "I'm a BSc CSIT student from Nepal learning to build full-stack web applications with the MERN stack. I enjoy turning ideas into practical, user-friendly products and I'm looking for my first opportunity to grow on a real development team.",

  about: [
    "I'm an aspiring full-stack developer passionate about building practical, user-friendly web applications. I enjoy learning new technologies, solving problems, and transforming ideas into functional digital experiences.",

    "My foundation comes from my BSc CSIT studies, where I've worked with programming fundamentals, databases, and web technologies. I built my first database-driven projects with PHP and MySQL, and I'm now focused on MERN stack development — MongoDB, Express.js, React and Node.js.",

    "I'm continuously improving my development skills through academic projects and hands-on practice. Right now I'm looking for an internship or entry-level role where I can contribute, learn from experienced developers, and grow into a confident full-stack engineer.",
  ],

  email: 'suminagaha76@gmail.com',

  image: '/images/profile-placeholder.svg',

  resume: '/resume.pdf',
  resumeFileName: 'Sumina-Gaha-Resume.pdf',
    showResume: false,
};

export const socials = {
  github: 'https://github.com/suminagaha',

  // Add your LinkedIn URL when available
  // linkedin: 'https://www.linkedin.com/in/your-username',
};

export const education = [
  {
    id: 'bsc-csit',
    degree: 'BSc CSIT',
    field: 'Bachelor of Science in Computer Science and Information Technology',
    institution: 'New Summit College',
    period: '2022 – Present',
    description:
      'Coursework across programming, data structures, databases, software engineering and web technologies — the foundation for my academic projects.',
    type: 'degree',
  },
  {
    id: 'mern',
    degree: 'MERN Stack Development',
    field: 'Self-directed learning',
    institution: 'Hands-on practice & personal projects',
    status: 'Ongoing',
    period: '',
    description:
      'Learning MongoDB, Express.js, React and Node.js by building real features — authentication, REST APIs, payment integration and dashboards — in my RewardCart project.',
    type: 'learning',
  },
];

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

/** True when a value has been filled in (not empty and not a [PLACEHOLDER]). */
export function isFilled(value) {
  return typeof value === 'string' && value.trim() !== '' && !value.trim().startsWith('[');
}

/** True when a value is a usable link. */
export function isLink(value) {
  return isFilled(value) && /^(https?:\/\/|mailto:)/i.test(value.trim());
}
