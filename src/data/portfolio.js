import graphicDesignSampleTwo from '../assets/graphic-design-sample-2.png'
import graphicDesignSampleThree from '../assets/graphic-design-sample-4.png'
import graphicDesignSampleFour from '../assets/graphic-design-sample-5.png'
import graphicDesignSampleSix from '../assets/graphic-design-sample-6.png'
import graphicDesignSampleSeven from '../assets/graphic-design-sample-7.png'
import medicalTriageDashboard from '../assets/medical-triage-dashboard.png'
import projectDashboard from '../assets/mabuhightrack-dashboard.png'
import photographySampleFour from '../assets/photography-sample-4.png'
import creativebloxPackagingDesign from '../assets/creativeblox/packaging-design.jpg'
import creativebloxLogoDesign from '../assets/creativeblox/logo-design.jpg'
import creativebloxProductPhotography from '../assets/creativeblox/product-photography.jpg'
import creativebloxAmazonAPlus from '../assets/creativeblox/amazon-a-plus-content.jpg'
import creativebloxTikTokAffiliate from '../assets/creativeblox/tiktok-affiliate-video.jpg'
import creativebloxWhiteLabel from '../assets/creativeblox/white-label-services.jpg'
import creativebloxProductVideos from '../assets/creativeblox/product-videos.jpg'
import creativebloxBrandIntro from '../assets/creativeblox/brand-introduction.jpg'
import creativebloxAmazonListingReview from '../assets/creativeblox/amazon-listing-review.jpg'
import creativebloxHowCanHelp from '../assets/creativeblox/how-creativeblox-can-help.jpg'
import creativebloxAmazonKeyUpdates from '../assets/creativeblox/amazon-3-key-updates.jpg'
import creativebloxDesignToProductCosmic from '../assets/creativeblox/design-to-product-cosmic-odyssey.jpg'
import creativebloxAmazonRequirements from '../assets/creativeblox/amazon-listing-requirements.jpg'
import creativebloxDesignToProductPlayworks from '../assets/creativeblox/design-to-product-playworks.jpg'

export const roles = [
  'Administrative Support',
  'Social Media Management',
  'HR Assistance',
]

export const profile = {
  name: 'Princess Angel R. Paslot',
  email: 'princessangel.paslot@gmail.com',
  phone: '09676498162',
  location: 'Carmen, Davao del Norte, Philippines',
  tagline: 'Administrative Support | Social Media Management',
  summary:
    'Helping businesses stay organized, manage daily operations, and build a consistent online presence through reliable administrative support and creative social media management.',
  github: 'https://github.com/princesspaslot',
  linkedin: 'https://www.linkedin.com/in/princess-angel-paslot-03568b315/',
  facebook: 'https://www.facebook.com/yourprincess.angel',
  portfolioUrl: 'https://princess-angel-portfolio.vercel.app/',
}

export const stats = [
  { label: 'IT Systems Built', value: '4+' },
  { label: 'Skill Categories', value: '5' },
  { label: 'Certifications', value: '7+' },
  { label: 'Availability', value: 'Open' },
]

export const skillCategories = [
  {
    category: 'Administrative Support',
    icon: 'Briefcase',
    tools: [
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
    category: 'Social Media Management',
    icon: 'Monitor',
    tools: [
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
    category: 'Human Resources Support',
    icon: 'Users',
    tools: [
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
    category: 'Technical & Digital Skills',
    icon: 'Code',
    tools: [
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

// Legacy skills array kept for backward compatibility
export const skills = skillCategories.map(({ category, tools }) => ({
  category,
  level: null,
  tools,
}))

export const projectCategories = [
  'All',
  'Administrative & Business Systems',
  'Information Management Systems',
  'Creative Works',
  'Social Media Content',
]

const creativebloxSocialMediaGallery = [
  { src: creativebloxPackagingDesign, label: 'Packaging Design' },
  { src: creativebloxLogoDesign, label: 'Logo Design' },
  { src: creativebloxProductPhotography, label: 'Product Photography' },
  { src: creativebloxAmazonAPlus, label: 'Amazon A+ Content' },
  { src: creativebloxTikTokAffiliate, label: 'TikTok Affiliate Video' },
  { src: creativebloxWhiteLabel, label: 'White Label Services' },
  { src: creativebloxProductVideos, label: 'Product Videos' },
  { src: creativebloxBrandIntro, label: 'Brand Introduction' },
  { src: creativebloxAmazonListingReview, label: 'Amazon Listing Review' },
  { src: creativebloxHowCanHelp, label: 'How CreativeBlox Can Help' },
  { src: creativebloxAmazonKeyUpdates, label: 'Amazon 3 Key Updates' },
  { src: creativebloxAmazonRequirements, label: 'Amazon Listing Requirements' },
  { src: creativebloxDesignToProductCosmic, label: 'Design to Final Product — Cosmic Odyssey' },
  { src: creativebloxDesignToProductPlayworks, label: 'Design to Final Product — PlayWorks' },
]

const graphicDesignReviewLinks = [
  { label: 'Graphic Design 2', url: graphicDesignSampleThree },
  { label: 'Graphic Design 3', url: graphicDesignSampleFour },
  { label: 'Graphic Design 4', url: graphicDesignSampleSix },
  { label: 'Graphic Design 5', url: graphicDesignSampleSeven },
]

const videoReviewLinks = [
  { label: 'Video Edit 1', url: 'https://drive.google.com/file/d/1QQ1wOE3oFZuYJVHqZtzyWXBpjx9U5FhF/view?usp=drive_link' },
  { label: 'Video Edit 2', url: 'https://drive.google.com/file/d/10kSXOTRBVNFB-oJDiknDZ6W6JIXPiUj1/view?t=3.995781' },
  { label: 'Video Edit 3', url: 'https://drive.google.com/file/d/12Qde7pPZe7ZH33upBHhRxvwIQv1M_t-k/view' },
]

const pictureReviewLinks = [
  { label: 'Picture Folder 2', url: 'https://drive.google.com/drive/folders/10eGi-DSYmEZMACKuzP87WTcCCUyhLQ3d?usp=sharing' },
  { label: 'Picture Folder 3', url: 'https://drive.google.com/drive/folders/10DDAhnCJRhVWTlqTVwOsDGK1F2TT6dyc?usp=drive_link' },
  { label: 'Picture Folder 4', url: 'https://drive.google.com/drive/folders/10k-UPWPno_gARdFs3irYuunygJDUQvgA' },
  { label: 'Picture Folder 5', url: 'https://drive.google.com/drive/folders/1-OsIoTTgRWGUr18m3UKPYHRvYFUobnlH' },
]

export const projects = [
  {
    id: 'creativeblox-social-media',
    title: 'CreativeBlox Social Media Content',
    role: 'Social Media Manager',
    description:
      'Social media posts and brand visuals created for CreativeBlox Multimedia Studio — service showcases, Amazon listing education, brand storytelling, and design-to-product campaigns that keep the brand active and consistent online.',
    category: 'Social Media Content',
    image: creativebloxBrandIntro,
    stack: ['Canva', 'Content Creation', 'Brand Consistency', 'Copywriting'],
    stats: ['Service showcases', 'Amazon education posts', 'Brand campaigns', 'Design-to-product stories'],
    gallery: creativebloxSocialMediaGallery,
  },
  {
    id: 'mabuhightrack',
    title: 'MabuHighTrack',
    role: 'Project Manager, System Analyst',
    description: 'A student performance tracking system with analytics dashboards and AI-powered prediction insights. Supports role-based access, academic monitoring, and data-driven decision-making for school administrators.',
    category: 'Information Management Systems',
    image: projectDashboard,
    stack: ['React', 'Node.js', 'Analytics', 'AI Prediction'],
    stats: ['Predictive Insights', 'Role-based Dashboard', 'Academic Monitoring'],
    liveUrl: '#',
    githubUrl: 'https://github.com/princesspaslot',
  },
  {
    id: 'medical-triage',
    title: 'Medical Triage System',
    role: 'Developer, Analyst',
    description: 'A patient prioritization platform for efficient healthcare queue management and response. Automates triage logic, tracks patient records, and helps staff prioritize based on urgency.',
    category: 'Administrative & Business Systems',
    image: medicalTriageDashboard,
    stack: ['Filament-Laravel', 'PHP', 'MySQL', 'Healthcare'],
    stats: ['Priority rules', 'Queue management', 'Patient records'],
    liveUrl: '#',
    githubUrl: 'https://github.com/luvjenni/MedTriage',
  },
  {
    id: 'graphic-design-collection',
    title: 'Graphic Design Collection',
    role: 'Graphic Designer',
    description: 'A collection of social media graphics, posters, layouts, and visual brand pieces created for clear communication and professional presentation.',
    category: 'Creative Works',
    image: graphicDesignSampleSix,
    stack: ['Canva', 'Photoshop', 'Layouting', 'Typography'],
    stats: ['Poster designs', 'Social graphics', 'Visual hierarchy'],
    liveUrl: graphicDesignSampleTwo,
    liveLabel: 'Review Designs',
    reviewLinks: graphicDesignReviewLinks,
  },
  {
    id: 'video-editing-showcase',
    title: 'Video Presentation & Editing',
    role: 'Video Editor, Presenter',
    description: 'Edited and presented video content with storytelling, pacing, clean visuals, and audience-focused delivery. Demonstrates communication and content production skills.',
    category: 'Creative Works',
    image: 'https://drive.google.com/thumbnail?id=10kSXOTRBVNFB-oJDiknDZ6W6JIXPiUj1&sz=w1200',
    stack: ['CapCut', 'Premiere Pro', 'Storytelling', 'Presentation'],
    stats: ['Video editing', 'On-camera delivery', 'Creative direction'],
    liveUrl: 'https://drive.google.com/file/d/1Qso_uoCOJKIJ0gpMwfeEaW4n6XvqIgyY/view?usp=drive_link',
    liveLabel: 'Review Videos',
    reviewLinks: videoReviewLinks,
  },
  {
    id: 'photography-collection',
    title: 'Pictures & Photography',
    role: 'Photographer, Photo Editor',
    description: 'A photography collection focused on composition, meaningful moments, lighting, and polished image editing.',
    category: 'Creative Works',
    image: photographySampleFour,
    stack: ['Photography', 'Photo Editing', 'Composition', 'Lighting'],
    stats: ['Portraits', 'Event moments', 'Edited visuals'],
    liveUrl: 'https://drive.google.com/drive/folders/1-PZralj3lNZ_Vs65zwIQSzIGJ-8Y1T6h?usp=sharing',
    liveLabel: 'Review Pictures',
    reviewLinks: pictureReviewLinks,
  },
]

export const certificates = [
  {
    id: 'level-app-top-15-finalist',
    title: 'Top 15 Finalist - Level App 2.0 Final Pitching Competition',
    issuer: 'Davao Del Norte State College',
    date: 'May 16, 2025',
    category: 'Awards & Recognition',
    filters: ['Awards & Recognition', 'Information Technology'],
    image: '/certificates/level-app-top-15-finalist.png',
    description:
      'Awarded to Thryvex for reaching the Top 15 finalists in the Level App 2.0 final pitching competition, recognizing creative vision, presentation, and entrepreneurial determination.',
    details: ['Top 15 finalist recognition', 'Level App 2.0 final pitching competition', 'Highlighted startup creativity, presentation, and entrepreneurship'],
    skills: ['Startup Pitching', 'Entrepreneurship', 'Presentation', 'Innovation'],
    featured: true,
  },
  {
    id: 'level-app-participation',
    title: 'Level App 2.0 Certificate of Participation',
    issuer: 'Davao Del Norte State College',
    date: 'May 16, 2025',
    category: 'Awards & Recognition',
    filters: ['Awards & Recognition', 'Information Technology'],
    image: '/certificates/level-app-participation.png',
    description:
      'Presented to Thryvex for active participation and exemplary efforts in showcasing a startup project during the Level App 2.0 event.',
    details: ['Participated in Level App 2.0', 'Showcased a startup project through pitching and booth exhibit', 'Recognized for innovation in IT and technopreneurship'],
    skills: ['Technopreneurship', 'Startup Showcase', 'Team Collaboration', 'Innovation'],
    featured: true,
  },
  {
    id: 'internship-etiquette',
    title: 'Test Interpretation, 3K Session "Kwentuhan, Kumustahan at Kahalagahan" and Talk on Internship Etiquette',
    issuer: 'Davao Del Norte State College',
    date: 'September 19, 2025',
    category: 'Seminar / Internship Training',
    filters: ['Seminars', 'Professional Development'],
    image: '/certificates/internship-etiquette.png',
    description:
      'A professional development certificate covering test interpretation, wellness-centered student conversations, and internship etiquette preparation.',
    details: ['3K Session: Kwentuhan, Kumustahan at Kahalagahan', 'Talk on Internship Etiquette', 'Focused on communication, professionalism, and student readiness'],
    skills: ['Internship Etiquette', 'Communication', 'Professional Development', 'Student Training'],
    featured: true,
  },
  {
    id: 'color-theory-graphic-design',
    title: 'The Power of Color in Graphic Design: Theory, Psychology, and Practice',
    issuer: 'Davao Del Norte State College',
    date: 'November 5, 2025',
    category: 'Graphic Design',
    filters: ['Graphic Design'],
    image: '/certificates/color-theory-graphic-design.png',
    description:
      'A graphic design certificate focused on color theory, visual psychology, creative decision-making, and practical design application.',
    details: ['Covered color theory and psychology', 'Focused on visual design principles', 'Strengthened creative layout and design judgment'],
    skills: ['Graphic Design', 'Color Theory', 'Visual Design', 'Creativity'],
    featured: true,
  },
  {
    id: 'journey-it-specialist',
    title: 'Journey from Science Practitioner to Information Technology Specialist',
    issuer: 'Davao Del Norte State College',
    date: 'October 17, 2025',
    category: 'Information Technology',
    filters: ['Information Technology', 'Professional Development'],
    image: '/certificates/journey-it-specialist.png',
    description:
      'A career development certificate highlighting the professional journey from science practice toward information technology specialization.',
    details: ['Focused on IT career growth', 'Covered professional transition into technology', 'Highlighted industry awareness and long-term development'],
    skills: ['Information Technology', 'Career Development', 'Tech Industry', 'Professional Growth'],
    featured: true,
  },
  {
    id: 'ethical-hacker-cisco',
    title: 'Ethical Hacker',
    issuer: 'Cisco Networking Academy',
    date: 'December 4, 2025',
    category: 'Cybersecurity',
    filters: ['Seminars', 'Cybersecurity'],
    image: '/certificates/ethical-hacker-cisco.png',
    description:
      'A Cisco Networking Academy cybersecurity certificate introducing ethical hacking concepts, network defense awareness, and security fundamentals.',
    details: ['Awarded by Cisco Networking Academy', 'Focused on ethical hacking fundamentals', 'Covered cybersecurity and network security concepts'],
    skills: ['Ethical Hacking', 'Cybersecurity', 'Network Security', 'Cisco Networking'],
    featured: true,
  },
  {
    id: 'cisco-packet-tracer',
    title: 'Getting Started with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy',
    date: 'January 28, 2024',
    category: 'Networking',
    filters: ['Seminars', 'Networking', 'Information Technology'],
    image: '/certificates/cisco-packet-tracer.png',
    description:
      'Awarded to Paslot Princess Angel for successfully completing Getting Started with Cisco Packet Tracer through the Cisco Networking Academy program.',
    details: ['Awarded by Networking Academy', 'Completion date: January 28, 2024', 'Cisco Networking Academy program'],
    skills: ['Cisco Packet Tracer', 'Networking', 'Network Simulation', 'Cisco Networking'],
    featured: true,
  },
]

export const certificateFilters = [
  'All',
  'Seminars',
  'Information Technology',
  'Graphic Design',
  'Awards & Recognition',
]

export const workExperience = [
  {
    id: 'creativeblox',
    company: 'CreativeBlox Multimedia Studio',
    role: 'HR Assistant | Social Media Manager',
    type: 'Professional Role',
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
    skills: ['HR Support', 'Recruitment Coordination', 'Social Media', 'Content Creation', 'Administration'],
  },
  {
    id: 'ojt',
    company: 'On-the-Job Training (OJT)',
    role: 'OJT Team Leader / System Developer',
    type: 'Academic Internship',
    period: 'February 2026 – May 2026',
    description:
      'Led coordination and delivery for internship projects while contributing to system development and documentation.',
    responsibilities: [
      'Led team coordination, task distribution, and project delivery',
      'Prepared documentation, progress reports, and technical records',
      'Applied knowledge in system analysis, development, and testing',
      'Developed and contributed to the Medical Triage System',
      'Coordinated with supervisors and stakeholders on project requirements',
    ],
    skills: ['Team Leadership', 'System Development', 'Documentation', 'Project Management', 'Communication'],
  },
]

export const toolsAndTechnologies = [
  {
    group: 'Google Workspace',
    items: ['Gmail', 'Google Docs', 'Google Sheets', 'Google Drive', 'Google Calendar', 'Google Meet'],
  },
  {
    group: 'Communication & Collaboration',
    items: ['Slack', 'Zoom', 'Microsoft Teams'],
  },
  {
    group: 'Social Media & Content Creation',
    items: ['Canva', 'Meta Business Suite', 'Facebook', 'Instagram', 'TikTok'],
  },
  {
    group: 'Productivity & Project Management',
    items: ['Trello', 'Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint'],
  },
  {
    group: 'AI & Productivity Tools',
    items: ['ChatGPT', 'AI-powered writing and brainstorming tools'],
  },
]

export const achievements = [
  { year: '2026', title: 'Junior Digital Operations Support at CreativeBlox', type: 'Work Experience', description: 'Provides administrative and digital operations support as an independent contractor, handling documentation, coordination, records management, and content operations.' },
  { year: '2026', title: 'Developed MabuHighTrack System', type: 'System Development', description: 'Led planning and analysis for a student performance tracking platform with dashboards and prediction insights.' },
  { year: '2026', title: 'OJT Team Leader', type: 'Leadership', description: 'Coordinated team responsibilities, project delivery, and documentation while contributing to a medical triage system.' },
  { year: '2025', title: 'Full Stack Development Training', type: 'Training', description: 'Completed hands-on development training covering modern web application structure and deployment practices.' },
  { year: '2024', title: 'Academic and Creative Recognition', type: 'Awards & Recognition', description: 'Built a multidisciplinary portfolio across technology, creative media, presentations, and user-centered design.' },
]
