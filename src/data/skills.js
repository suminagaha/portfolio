import {
  SiBootstrap,
  SiC,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';

/**
 * `focus: true` marks technologies that are part of my current learning
 * focus (the MERN stack). No proficiency percentages on purpose.
 */
export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Building responsive, accessible interfaces.',
    skills: [
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#1572B6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'React.js', icon: SiReact, color: '#61DAFB', focus: true },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Server-side logic, REST APIs and authentication.',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E', focus: true },
      { name: 'Express.js', icon: SiExpress, color: 'currentColor', focus: true },
      { name: 'PHP', icon: SiPhp, color: '#777BB4' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Modelling and querying application data.',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248', focus: true },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Fundamentals from my CSIT coursework.',
    skills: [
      { name: 'Java', icon: FaJava, color: '#E76F00' },
      { name: 'C', icon: SiC, color: '#A8B9CC' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Everyday development workflow.',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: 'currentColor' },
      { name: 'VS Code', icon: VscVscode, color: '#2F9DF4' },
    ],
  },
];
