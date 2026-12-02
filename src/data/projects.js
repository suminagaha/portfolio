/**
 * ------------------------------------------------------------------
 *  PROJECTS
 * ------------------------------------------------------------------
 *  - github / demo: set to a real URL, or leave as null.
 *    null links are shown as "coming soon" — never as broken links.
 *  - image: replace the placeholder SVGs in public/images/projects/
 *    with real screenshots (16:10 ratio works best, e.g. 1600×1000).
 *  - status: 'in-development' shows a badge; null hides it.
 */

export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'mern', label: 'MERN Stack' },
  { id: 'php', label: 'PHP & MySQL' },
  { id: 'ecommerce', label: 'E-commerce' },
  { id: 'systems', label: 'Systems & Portals' },
];

export const projects = [
  {
    id: 'rewardcart',
    title: 'RewardCart',
    subtitle: 'Rewards-Based E-Commerce & Loyalty System',
    summary:
      'An e-commerce app where customers shop, pay through Khalti sandbox, earn reward points and redeem them for discount coupons.',
    description:
      'A rewards-based e-commerce application where customers can purchase products, make payments through Khalti sandbox integration, earn reward points, and redeem points for discount coupons. Admins manage products, campaigns and orders from a dedicated dashboard.',
    features: [
      'User authentication',
      'Product browsing',
      'Shopping cart',
      'Order management',
      'Khalti sandbox payment integration',
      'Reward point calculation',
      'Coupon redemption',
      'Admin dashboard',
      'Product and campaign management',
    ],
    tech: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'Khalti Sandbox',
    ],
    categories: ['mern', 'ecommerce'],
    status: 'in-development',
    statusNote:
      'This project is currently under development. The feature list describes the planned scope, which is being implemented and tested.',
    image: '/images/projects/rewardcart.svg',
    github: null, // TODO: add repository URL
    demo: null, // TODO: add live demo URL
    accent: '#8b5cf6',
  },
  {
    id: 'qwaiting',
    title: 'QWaiting',
    subtitle: 'Hospital Queue Management System',
    summary:
      'A hospital queue app that simplifies patient token booking, live queue tracking and priority handling for emergencies and senior citizens.',
    description:
      'A hospital queue management application designed to simplify patient token booking and queue management. Patients can book and track tokens online, while admins and receptionists manage the queue and give priority to emergency cases and senior citizens.',
    features: [
      'Online token booking',
      'Patient dashboard',
      'Token availability',
      'Queue tracking',
      'Token cancellation',
      'Priority management for emergency cases and senior citizens',
      'Admin and receptionist functionality',
    ],
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'Bootstrap'],
    categories: ['php', 'systems'],
    status: null,
    image: '/images/projects/qwaiting.svg',
    github: null, // TODO
    demo: null, // TODO
    accent: '#3b82f6',
  },
  {
    id: 'ecoproducts',
    title: 'EcoProducts Shop',
    subtitle: 'Sustainable E-Commerce Website',
    summary:
      'An e-commerce website that promotes environmentally friendly products, with categories, product details and database-driven management.',
    description:
      'An e-commerce website designed to promote environmentally friendly products and sustainable shopping. Products are organised into categories and managed from a MySQL database.',
    features: [
      'Product listings',
      'Product categories',
      'Shopping interface',
      'Product details',
      'Database-driven product management',
    ],
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'Bootstrap'],
    categories: ['php', 'ecommerce'],
    status: null,
    image: '/images/projects/ecoproducts.svg',
    github: null, // TODO
    demo: null, // TODO
    accent: '#22c55e',
  },
  {
    id: 'myclistel',
    title: 'MyClistel',
    subtitle: 'Client and Service Portal',
    summary:
      'A client and staff communication platform for sharing documents, scheduling tasks and keeping information organised.',
    description:
      'A client and staff communication platform designed to facilitate document sharing, task scheduling, and communication, keeping information exchange between clients and staff organised in one place.',
    features: [
      'Document sharing',
      'Task scheduling',
      'Client-staff communication',
      'Organized information exchange',
    ],
    // TODO: add the actual technologies once confirmed, e.g. ['React', 'Node.js', ...]
    tech: [],
    categories: ['systems'],
    status: null,
    image: '/images/projects/myclistel.svg',
    github: null, // TODO
    demo: null, // TODO
    accent: '#06b6d4',
  },
];
