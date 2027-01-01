// Everything on the portfolio page except notes, which come from src/content/notes.

export const intro = {
  headline: 'I lead R&D that puts AI to work in industrial robots.',
  text: [
    'I’m a Global R&D Manager in ABB Robotics’ Physical AI organization and site lead of its Milpitas R&D center in California. My teams in the US, Europe and Asia turn advances in AI, computer vision and robotics into products that work on real factory and warehouse floors.',
    'I’ve spent 25 years in industrial automation, from commissioning control systems to building robot vision platforms.',
  ],
};

export interface Work {
  when: string;
  title: string;
  text: string;
  link: { label: string; href: string };
}

export const work: Work[] = [
  {
    when: '2026',
    title: 'AI Robot Trainer',
    text: 'Lets teams train vision AI models on their own parts and processes, then deploy them to robots at the edge without deep AI expertise. I lead its R&D. It launched in October 2026 and received the 2026 ABB Robotics GRC Award for Defining Innovation.',
    link: {
      label: 'Read ABB’s announcement',
      href: 'https://www.abb.com/global/en/news/139391/prsrl-abb-robotics-enables-anyone-to-train-deploy-and-optimize-ai-powered-robotics-applications',
    },
  },
  {
    when: '2023',
    title: 'Robotic Item Picker',
    text: 'Uses 3D cameras and machine learning to pick varied items in warehouses and fulfillment centers. I was architect of the underlying machine vision platform, then led the teams that built the picking solution.',
    link: {
      label: 'Read the launch announcement',
      href: 'https://new.abb.com/news/detail/102366/prsrl-abbs-ai-enabled-robotic-item-picker-makes-fulfilment-faster-and-more-efficient',
    },
  },
  {
    when: '2017–2021',
    title: 'Predictive maintenance for robots',
    text: 'A cloud-based system that detects anomalies in robots while they are being manufactured. I was solution architect and project manager, and co-wrote an ABB Review article on the approach.',
    link: {
      label: 'Read the article',
      href: 'https://new.abb.com/news/detail/70145/anomaly-detection-algorithm-keeps-robots-in-the-pink',
    },
  },
];

export interface Job {
  when: string;
  role: string;
  place: string;
  text: string;
}

export const experience: Job[] = [
  {
    when: '2024–now',
    role: 'Global R&D Manager and Site Lead',
    place: 'ABB Robotics, San Jose, California',
    text: 'Set technology strategy and lead R&D for AI Robot Trainer, Robotic Item Picker and the cloud and edge AI platform behind them. Built capability centers across India, Europe and China.',
  },
  {
    when: '2021–2024',
    role: 'Senior Project Manager',
    place: 'ABB, San Jose, California',
    text: 'Led the teams designing and building robotic item picking with 3D stereo cameras and machine learning. Worked with engineering, sales and service on go-to-market strategy.',
  },
  {
    when: '2017–2021',
    role: 'Principal Engineer',
    place: 'ABB, San Jose, California',
    text: 'Architect of the machine vision platform for item picking and singulation, including its neural network library and robot interface.',
  },
  {
    when: '2011–2017',
    role: 'Technical Specialist',
    place: 'ABB, Bengaluru, India',
    text: 'Led work on a technology framework for smart factories, including low-cost IoT gateways over 3G and LTE.',
  },
  {
    when: '2009–2011',
    role: 'Technical Manager',
    place: 'ABB, Bengaluru, India',
    text: 'Delivered the embedded web platform for a smart energy meter gateway.',
  },
  {
    when: '2006–2009',
    role: 'Senior, then Principal Software Development Engineer',
    place: 'Invensys Process Systems, Hyderabad, India',
    text: 'Led the team behind a workflow-based tool that generates control logic and graphics automatically.',
  },
  {
    when: '2003–2006',
    role: 'Member of Research Staff',
    place: 'ABB, Bengaluru, India',
    text: 'Researched and developed an integrated industrial controller on embedded Linux with a built-in web server.',
  },
  {
    when: '1998–2003',
    role: 'Early career',
    place: 'Focaal Automation, ABB and Kshema Technologies, India',
    text: 'Commissioned control, terminal automation and fire detection systems, then moved into software development.',
  },
];

export interface Patent {
  when: string;
  title: string;
  number: string;
  href: string;
}

// These are published applications, so the page doesn't call them granted patents.
export const patents: Patent[] = [
  {
    when: '2025',
    title: 'Detection of objects having occluded corners',
    number: 'WO2025193226A1',
    href: 'https://patents.google.com/patent/WO2025193226A1/en',
  },
  {
    when: '2025',
    title: 'Robotic system for conducting item-specific in-process inspection',
    number: 'WO2025085081A1',
    href: 'https://patents.google.com/patent/WO2025085081A1/en',
  },
  {
    when: '2023',
    title: 'Empty container detection by perturbation',
    number: 'WO2023233181A1',
    href: 'https://patents.google.com/patent/WO2023233181A1/en',
  },
  {
    when: '2018',
    title: 'A method and a system for operating appliances in a building',
    number: 'WO2018122582A1',
    href: 'https://patents.google.com/patent/WO2018122582A1/en',
  },
  {
    when: '2018',
    title: 'A method and a system for providing privacy enabled surveillance in a building',
    number: 'WO2018122581A1',
    href: 'https://patents.google.com/patent/WO2018122581A1/en',
  },
  {
    when: '2009',
    title:
      'System and method for generating control system database and graphics from schema-based intermediate descriptions',
    number: 'US20090282067A1',
    href: 'https://patents.google.com/patent/US20090282067A1/en',
  },
];

export interface Study {
  when: string;
  title: string;
  place: string;
}

export const education: Study[] = [
  {
    when: '2021–2022',
    title: 'Executive MBA',
    place: 'Quantic School of Business and Technology',
  },
  {
    when: '1994–1998',
    title: 'BTech, Electrical and Electronics Engineering',
    place: 'Daita Madhusudana Sastry Sri Venkateswara Hindu College of Engineering',
  },
];

export const courses: Study[] = [
  { when: '2025', title: 'IGNITE Advanced', place: 'ABB' },
  { when: '2024', title: 'LandingLens Computer Vision Fundamentals', place: 'LandingAI' },
  { when: '2019', title: 'Machine Learning', place: 'Coursera' },
  { when: '2019', title: 'Management in Engineering I', place: 'MITx' },
  {
    when: '2019',
    title: 'Artificial Intelligence: Implications for Business Strategy',
    place: 'MIT Sloan School of Management',
  },
];
