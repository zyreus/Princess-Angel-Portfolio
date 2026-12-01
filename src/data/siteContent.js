/**
 * Single source of truth for portfolio professional content.
 * Prefer importing from here for new/redesigned sections.
 */

export const RESUME_PDF_PATH = '/assets/princess-angel-paslot-resume.pdf'
export const RESUME_PDF_FILENAME = 'Princess Angel Paslot_Resume.pdf'

export const siteProfile = {
  name: 'Princess Angel R. Paslot',
  firstName: 'Princess Angel',
  lastName: 'R. Paslot',
  headline: 'Administrative Support | Social Media Management',
  email: 'princessangel.paslot@gmail.com',
  phone: '09676498162',
  location: 'Carmen, Davao del Norte, Philippines',
  portfolioUrl: 'https://princess-angel-portfolio.vercel.app/',
  linkedin: 'https://www.linkedin.com/in/princess-angel-paslot-03568b315/',
  github: 'https://github.com/princesspaslot',
  facebook: 'https://www.facebook.com/yourprincess.angel',
}

export const heroContent = {
  label: 'Hello, I\'m',
  name: siteProfile.name,
  headline: siteProfile.headline,
  paragraphs: [
    'Helping businesses stay organized, manage daily operations, and build a consistent online presence through reliable administrative support and creative social media management.',
    'I bring a combination of organization, creativity, communication, and technical knowledge to help businesses work efficiently and grow digitally.',
  ],
  highlights: ['Administrative Support', 'Social Media Management', 'HR Assistance'],
}

export const aboutContent = {
  title: 'About Me',
  paragraphs: [
    'I am an Information Technology graduate with experience in administrative support, human resources assistance, and social media management. I currently work at CreativeBlox, where I take on responsibilities as an HR Assistant while also managing social media tasks.',
    'Through my experience, I have developed skills in organization, communication, multitasking, content creation, coordination, and digital tools. I am comfortable handling administrative tasks, managing information, supporting recruitment activities, creating social media content, and helping maintain organized workflows.',
    'With my background in IT, I am tech-savvy, adaptable, and quick to learn new tools and systems. I enjoy combining efficiency and creativity in my work, whether assisting with daily operations or helping businesses maintain their online presence.',
    'I am continuously learning, improving, and looking for opportunities where I can contribute my skills, support a team, and grow professionally.',
  ],
  accentCards: [
    { title: 'Current Role', copy: 'HR Assistant & Social Media Manager at CreativeBlox' },
    { title: 'Background', copy: 'BS Information Technology graduate with strong digital fluency' },
    { title: 'Focus', copy: 'Organization, communication, content, and reliable support' },
  ],
}

export const skillGroups = [
  {
    id: 'admin',
    title: 'Administrative Support',
    items: [
      'Email and Inbox Management',
      'Calendar and Schedule Management',
      'Data Entry and Record Keeping',
      'Document Preparation and Formatting',
      'File and Folder Organization',
      'Internet Research',
      'Task Management and Coordination',
      'Meeting Coordination',
      'Appointment Scheduling',
      'Follow Up Management',
      'Information Organization',
      'Time Management',
      'Attention to Detail',
      'Multitasking',
      'Administrative Assistance',
    ],
  },
  {
    id: 'social',
    title: 'Social Media Management',
    items: [
      'Social Media Management',
      'Content Planning',
      'Content Calendar Creation',
      'Social Media Content Creation',
      'Caption Writing and Copywriting',
      'Content Scheduling',
      'Social Media Page Management',
      'Community Engagement',
      'Basic Graphic Design',
      'Branding and Visual Consistency',
      'Content Research',
      'Engagement Monitoring',
      'Social Media Marketing Support',
      'Creative Content Development',
    ],
  },
  {
    id: 'hr',
    title: 'Human Resources Support',
    items: [
      'Recruitment Assistance',
      'Applicant Coordination',
      'Resume Screening Support',
      'Interview Scheduling',
      'Candidate Communication',
      'Employee Records Management',
      'HR Documentation',
      'Employee Information Organization',
      'Administrative HR Support',
      'Recruitment Coordination',
    ],
  },
  {
    id: 'tech',
    title: 'Technical & Digital Skills',
    items: [
      'Computer Proficiency',
      'Digital File Management',
      'Basic Troubleshooting',
      'Online Collaboration',
      'Software Navigation',
      'AI Assisted Productivity',
      'Basic Website Management',
      'Data and Information Management',
      'Technology Adaptability',
      'Digital Workflow Organization',
    ],
  },
]

export const toolGroups = [
  {
    title: 'Google Workspace',
    items: ['Gmail', 'Google Docs', 'Google Sheets', 'Google Drive', 'Google Calendar', 'Google Meet'],
  },
  {
    title: 'Communication & Collaboration',
    items: ['Slack', 'Zoom', 'Microsoft Teams'],
  },
  {
    title: 'Social Media & Content Creation',
    items: ['Canva', 'Meta Business Suite', 'Facebook', 'Instagram', 'TikTok'],
  },
  {
    title: 'Productivity & Project Management',
    items: ['Trello', 'Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint'],
  },
  {
    title: 'AI & Productivity Tools',
    items: ['ChatGPT', 'AI-powered writing and brainstorming tools'],
  },
]

export const servicesOffered = [
  {
    id: 'admin-support',
    title: 'Administrative Support',
    description:
      'Reliable administrative assistance to help businesses stay organized and manage their daily operations efficiently.',
    items: [
      'Email and inbox organization',
      'Data entry and spreadsheet management',
      'Document formatting and preparation',
      'File and folder organization',
      'Calendar and appointment scheduling',
      'Internet research',
      'Task tracking and follow ups',
      'General administrative support',
    ],
  },
  {
    id: 'social-media',
    title: 'Social Media Management',
    description:
      'Creative and organized social media support to help businesses maintain an active and consistent online presence.',
    items: [
      'Social media content creation',
      'Caption writing and copywriting',
      'Content calendar planning',
      'Post scheduling and publishing',
      'Canva graphic design',
      'Social media page management',
      'Community engagement support',
      'Content research and brainstorming',
      'Brand consistency',
    ],
  },
  {
    id: 'hr-support',
    title: 'HR Support',
    description:
      'Administrative and recruitment support to help organize applicant information, recruitment activities, and HR documentation.',
    items: [
      'Recruitment assistance',
      'Applicant coordination',
      'Resume screening support',
      'Interview scheduling',
      'Candidate communication',
      'Employee records organization',
      'HR document preparation',
      'Administrative HR tasks',
    ],
  },
]

export const educationContent = {
  degree: 'Bachelor of Science in Information Technology',
  school: 'Davao del Norte State College',
  location: 'Panabo City, Davao del Norte',
  years: '2022 – 2026',
  status: 'Graduate',
  description:
    'Graduate of the Bachelor of Science in Information Technology program, with a background in computer applications, information systems, technology, digital tools, problem solving, and technical support.',
}

export const strengths = [
  {
    title: 'Organized',
    copy: 'I value structure, proper documentation, and keeping tasks and information organized.',
  },
  {
    title: 'Adaptable',
    copy: 'I can adjust to different responsibilities, working environments, and tools while continuously learning new skills.',
  },
  {
    title: 'Tech-Savvy',
    copy: 'My IT background allows me to navigate digital platforms, understand technology, and adapt quickly to new systems.',
  },
  {
    title: 'Detail-Oriented',
    copy: 'I strive to produce accurate, organized, and consistent work.',
  },
  {
    title: 'Creative',
    copy: 'I enjoy creating engaging content, developing ideas, and contributing to a brand\'s visual identity and online presence.',
  },
  {
    title: 'Reliable',
    copy: 'I value accountability, clear communication, and completing tasks responsibly.',
  },
  {
    title: 'Willing to Learn',
    copy: 'I am open to feedback, new challenges, and opportunities to continuously improve.',
  },
]

export const workCategories = [
  {
    title: 'Social Media Content',
    description: 'Creative social media graphics, promotional materials, and branded content designed for online platforms.',
  },
  {
    title: 'Content Writing',
    description: 'Captions, promotional copy, social media content, and marketing materials written to communicate brand messages effectively.',
  },
  {
    title: 'Content Calendar',
    description: 'Organized social media content plans outlining topics, posting schedules, and content ideas.',
  },
  {
    title: 'Administrative Samples',
    description: 'Sample spreadsheets, organized records, document formatting, data entry, and administrative trackers.',
  },
  {
    title: 'HR Support Samples',
    description: 'Sample applicant trackers, recruitment records, interview schedules, and HR documentation using fictional information.',
  },
  {
    title: 'Productivity & Organization',
    description: 'Task trackers, project boards, checklists, and digital organization systems designed to support efficient workflows.',
  },
]

export const workIntro =
  'A collection of projects and work samples that showcase my skills in administrative support, social media management, content creation, organization, and digital tools.'

export const workClosing =
  'Selected projects and sample works are presented to demonstrate my skills, creativity, and working approach.'

export const contactContent = {
  title: "Let's Work Together!",
  tagline: 'Good work starts with the right support.',
  message:
    'I help businesses stay organized, manage day-to-day tasks, and maintain a consistent digital presence through dependable administrative support and creative social media management.',
  openTo: [
    'Administrative & Virtual Assistance',
    'Human Resources Support',
    'Social Media Management',
  ],
  closing: "Let's make work easier and ideas happen.",
}

export const primaryExperience = {
  id: 'creativeblox',
  company: 'CreativeBlox Multimedia Studio',
  role: 'HR Assistant | Social Media Manager',
  period: 'September 1, 2026 – Present',
  description:
    'I currently handle HR related responsibilities and social media management, combining administrative coordination with creative and digital tasks. My role involves supporting internal processes, organizing information, assisting with recruitment activities, and helping maintain the company\'s online presence.',
  responsibilities: [
    'Assist with HR and administrative tasks',
    'Support recruitment and applicant coordination',
    'Assist with applicant screening and interview scheduling',
    'Organize HR documents and employee information',
    'Coordinate communications and schedules',
    'Create social media content',
    'Write captions and promotional copy',
    'Assist with content planning and scheduling',
    'Manage and maintain social media pages',
    'Support the company\'s digital presence and brand consistency',
    'Handle other administrative and operational tasks as needed',
  ],
}
