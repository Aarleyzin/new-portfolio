export type ProductVisual = 'mapa' | 'base90' | 'stores' | 'glico' | 'australia';

export const profile = {
  name: 'Arlindo Orsini',
  initials: 'AO',
  email: 'aarleyzin@gmail.com',
  github: 'https://github.com/Aarleyzin',
  linkedin: 'https://www.linkedin.com/in/aarleyzin/',
  resume: '/arlindo-orsini-resume.pdf',
};

export const content = {
  menu: 'Open menu',
  closeMenu: 'Close menu',
  theme: 'Toggle color theme',
  nav: [
    { label: 'Home', href: '#top' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
  resume: 'Resume',
  hero: {
    eyebrow: 'Software Engineer · Based in Brazil',
    titleStart: "Hi, I'm ",
    titleHighlight: 'Aarley.',
    supportingLines: ['Building projects that', 'people enjoy using.'],
    primary: 'View Projects',
  },
  products: {
    items: [
      {
        name: 'Mapa de Cria',
        subtitle: 'Interactive GTA VI Map in Portuguese · Live',
        description:
          'Mapa de Cria is a free interactive map of Leonida for Brazilian players, with more than 9,000 points, search, filters by category and region, vehicle lists and chapter guides. It runs on desktop and mobile and works offline.',
        impact:
          'I design, build and run it as my own product. Players can track their progress without an account, or sign in with Google to keep it across devices. Optional paid features support the project.',
        tech: ['JavaScript', 'MapLibre GL', 'Firebase', 'Google Sign-In', 'PWA'],
        features: ['9,000+ map points', 'Search and filters', 'Progress tracking', 'Offline support', 'Google sign-in', 'Player reports'],
        links: [{ label: 'Visit site', href: 'https://mapadecria.com.br' }],
        image: '/projects/mapa-de-cria.webp',
        imageAlt: 'Mapa de Cria home page with the interactive map of Leonida',
        imageClass: 'mapa',
      },
      {
        name: 'Base90',
        subtitle: 'ERP & POS Management Panel · Delivered to client',
        description:
          'Base90 is an ERP panel built for a beverage and food business, now delivered to the client. It brings together point of sale, online menu, cart flow, order management, inventory control, cash register, customers, suppliers, sales history and business dashboards.',
        impact:
          'I built the system end to end, from the database and business rules to the screens the team uses at the counter and the menu customers order from.',
        tech: ['Next.js', 'TypeScript', 'Node.js', 'Prisma', 'PostgreSQL', 'Docker', 'REST APIs'],
        features: ['Point of sale', 'Online menu', 'Order management', 'Inventory control', 'Cash register', 'Dashboard analytics'],
        image: '/projects/base90.webp',
        imageAlt: 'Base90 POS and restaurant management dashboard screens',
        imageClass: 'base90',
      },
      {
        name: 'Cria Stores',
        subtitle: 'Digital Product Stores with Pix Checkout · Live',
        description:
          'Two storefronts running on one serverless backend: Rota de Cria, with animated GTA VI routes that follow the streets of the map, and Skills de Cria, a pack of AI prompts in Portuguese with working examples.',
        impact:
          'The buyer pays with Pix on the page. The server verifies the payment, sends the access link by email and unlocks the product in the browser. A refund revokes the access automatically.',
        tech: ['JavaScript', 'Node.js', 'Cloudflare Workers', 'Mercado Pago API', 'Resend', 'MapLibre GL'],
        features: ['Pix checkout', 'Signed webhooks', 'Email delivery', 'Protected content', 'Refund handling', 'Rate limiting'],
        links: [
          { label: 'Rota de Cria', href: 'https://rota.mapadecria.com.br' },
          { label: 'Skills de Cria', href: 'https://skills.mapadecria.com.br' },
        ],
        image: '/projects/cria-stores.webp',
        imageAlt: 'Rota de Cria store page with an animated route on the map',
        imageClass: 'stores',
      },
      {
        name: 'Glico AI',
        subtitle: 'Mobile-first Health Companion Concept',
        description:
          'Glico AI is a mobile-first health companion concept designed to help people with diabetes track glucose levels, meals, progress and personal health insights through a simple and friendly interface.',
        impact:
          'This project explores how mobile development and AI-assisted features can support better daily health tracking while keeping the experience accessible, responsible and easy to use.',
        tech: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'AI'],
        features: ['Glucose tracking', 'Meal journal', 'Progress dashboard', 'AI insights', 'Mobile-first UX', 'Health data organization'],
        image: '/projects/glico-ai.webp',
        imageAlt: 'Glico AI mobile health companion screens',
        imageClass: 'glico',
      },
      {
        name: 'Partiu Australia',
        subtitle: 'AI-powered Immigration Planning Concept',
        description:
          'Partiu Australia is an AI-powered immigration planning platform concept built to help Brazilians organize their move to Australia through personalized roadmaps, checklists, visa guidance, curated resources and AI assistance.',
        impact:
          'This project demonstrates product thinking, user journey design, AI integration and the ability to organize complex information into a clear and practical digital experience.',
        tech: ['Next.js', 'TypeScript', 'Node.js', 'Supabase', 'AI', 'REST APIs'],
        features: ['Personalized roadmap', 'AI assistant', 'Visa guidance', 'Checklist system', 'Curated resources', 'Community layer'],
        image: '/projects/partiu-australia.webp',
        imageAlt: 'Partiu Australia mobile app screens',
        imageClass: 'australia',
      },
    ],
  },
  about: {
    titleStart: 'About ',
    highlight: 'Me',
    role: 'Software Engineer',
    paragraphs: [
      "I'm a Software Engineer with over two years of hands-on experience building web, mobile and AI-powered products. Right now I'm studying Systems Analysis and Development at Estácio, while sharpening my engineering skills through Zero To Mastery Academy.",
      "I like turning ideas into things people actually use — software that works well, feels intuitive and holds up over time. Most of what I know today came from real projects, not just theory, and I'm still very much in that mode: building, breaking things, and figuring out better ways to do it.",
    ],
    cards: [
      {
        icon: 'Code2',
        title: 'Building',
        description:
          'Turning ideas into scalable web, mobile and AI-powered products with clean architecture and maintainable code.',
      },
      {
        icon: 'Brain',
        title: 'Product Thinking',
        description:
          "I enjoy solving real business problems by creating software that's simple, intuitive and built for people.",
      },
      {
        icon: 'Sprout',
        title: 'Continuous Growth',
        description:
          "I'm constantly learning through real projects, modern technologies and continuous education.",
      },
    ],
  },
  skills: {
    title: 'My Tech ',
    highlight: 'Stack',
    filters: ['All', 'Frontend', 'Backend', 'Mobile', 'Databases', 'Tools', 'AI'] as const,
    items: [
      { name: 'React', category: 'Frontend' },
      { name: 'Next.js', category: 'Frontend' },
      { name: 'TypeScript', category: 'Frontend' },
      { name: 'JavaScript', category: 'Frontend' },
      { name: 'Tailwind CSS', category: 'Frontend' },
      { name: 'MapLibre GL', category: 'Frontend' },
      { name: 'HTML/CSS', category: 'Frontend' },
      { name: 'Node.js', category: 'Backend' },
      { name: 'Prisma', category: 'Backend' },
      { name: 'REST APIs', category: 'Backend' },
      { name: 'Cloudflare Workers', category: 'Backend' },
      { name: 'Payment APIs', category: 'Backend' },
      { name: 'React Native', category: 'Mobile' },
      { name: 'Expo', category: 'Mobile' },
      { name: 'PostgreSQL', category: 'Databases' },
      { name: 'MySQL', category: 'Databases' },
      { name: 'Supabase', category: 'Databases' },
      { name: 'Firebase', category: 'Databases' },
      { name: 'Docker', category: 'Tools' },
      { name: 'Git/GitHub', category: 'Tools' },
      { name: 'Figma', category: 'Tools' },
      { name: 'VS Code', category: 'Tools' },
      { name: 'Generative AI', category: 'AI' },
      { name: 'LLM Integrations', category: 'AI' },
      { name: 'Workflow Automation', category: 'AI' },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's build something meaningful.",
    description:
      'Available for remote opportunities, freelance projects, product collaborations and software engineering roles.',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: {
    built: 'Built with Next.js.',
    credit: '© 2026 Aarley. All rights reserved.',
  },
} as const;
