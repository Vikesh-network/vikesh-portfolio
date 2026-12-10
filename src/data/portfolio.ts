export type Palette = { from: string; via: string; to: string; accent: string };
export const profile = {
  fullName: 'Vikesh V', displayName: 'Vikesh', firstName: 'VIKESH', seriesTag: 'THE SERIES', originalLabel: 'A VIKESH ORIGINAL',
  role: 'Aspiring Network Engineer', tagline: ['Networking', 'Cyber Security', 'Technical Support'],
  intro: 'A BCA graduate and aspiring Network Engineer with foundational knowledge of networking, cybersecurity, hardware and software, and a strong interest in learning and troubleshooting network systems.',
  location: 'Mannargudi, Tamil Nadu', email: 'vikesh.dev.engineer@gmail.com',
  links: { linkedin: 'https://linkedin.com/in/Vikesh-network-engineer', github: 'https://github.com/Vikesh-network' },
  resumePdf: '/assets/Vikesh_Networking_Engineer.pdf',
  portrait: { src: '/assets/vikesh-photo.jpg', srcSet: '/assets/vikesh-photo.jpg', alt: 'Vikesh V portrait' },
  interests: ['Networking Fundamentals', 'Cyber Security', 'Hardware & Software'],
};
export const education = [{ school: 'Vailankanni Matha Arts and Science College', place: 'Prathabaramapuram, Nagapattinam', degree: 'Bachelor of Computer Applications (BCA)', period: 'May 2023 – May 2026', score: '65%' }];
export const experience = [{ company: 'Marcello Tech', role: 'Cyber Security Intern', place: 'Internship', period: '02 Jul 2025 – 01 Aug 2025', points: ['Completed the internship programme “From Beginner to Expert” in Cyber Security.'] }];
export type Metric = { value: string; label: string };
export type Project = { id: string; title: string; year: string; genre: string; logline: string; stack: string[]; build: string[]; features: string[]; metrics: Metric[]; github?: string; palette: Palette; motif: 'shield' | 'flow' | 'tenants' };
const red: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const blue: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
export const projects: Project[] = [{ id: 'all-in-one-utility', title: 'All-In-One Utility System', year: 'Academic Project', genre: 'C# • .NET Framework 4.8 • Desktop Application', logline: 'A desktop application that brings everyday utility tools together in one easy-to-use dashboard.', stack: ['C#', '.NET Framework 4.8'], build: ['Developed a desktop application combining calculations, note-taking, unit conversion, password generation and system information checking in one platform.'], features: ['Calculations', 'Note-taking', 'Unit conversion', 'Password generation', 'System information'], metrics: [{ value: '5', label: 'utility functions described in the project' }], palette: blue, motif: 'flow' }];
export type Achievement = { id: string; title: string; org: string; detail: string; laurel: string; link?: string };
export const achievements: Achievement[] = [
 { id: 'internship', title: 'Cyber Security Internship', org: 'Marcello Tech', detail: '“From Beginner to Expert” internship programme, 02 July 2025 to 01 August 2025.', laurel: 'Internship' },
 { id: 'webinar', title: 'International Seminar', org: 'Sri Vasavi College, Erode', detail: 'Participated in the webinar on “Artificial Intelligence and Generative AI: Transforming the Future” on 26 July 2025.', laurel: 'Webinar' },
];
export type Certification = { issuer: string; name: string; link: string };
export const certifications: Certification[] = [];
export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };
export const skillCategories: SkillCategory[] = [
 { id: 'networking', title: 'Networking', subtitle: 'Foundational knowledge', skills: [{ name: 'Networking Fundamentals', mono: 'NF' }, { name: 'Network Troubleshooting', mono: 'NT' }] },
 { id: 'cyber', title: 'Cyber Security', subtitle: 'Internship exposure', skills: [{ name: 'Cyber Security Fundamentals', mono: 'CS' }] },
 { id: 'programming', title: 'Programming & Database', subtitle: 'Listed in the resume', skills: [{ name: 'C', mono: 'C' }, { name: 'Python', mono: 'Py' }, { name: 'MySQL', mono: 'My' }, { name: 'Java', mono: 'Jv' }, { name: 'JavaScript', mono: 'Js' }] },
 { id: 'web', title: 'Web Technology', subtitle: 'Listed in the resume', skills: [{ name: 'Web Application Packages', mono: 'WA' }] },
 { id: 'os', title: 'Operating Systems', subtitle: 'Listed in the resume', skills: [{ name: 'Windows 7', mono: 'W7' }, { name: 'Windows 8', mono: 'W8' }, { name: 'Windows 10', mono: 'W10' }, { name: 'Windows XP', mono: 'XP' }] },
 { id: 'strengths', title: 'Strengths', subtitle: 'Personal strengths', skills: [{ name: 'Hardware & Software Analytics', mono: 'HS' }, { name: 'Communication', mono: 'Co' }, { name: 'Leadership', mono: 'Ld' }, { name: 'Video & Photo Editing', mono: 'Ed' }] },
];
export const skillEvidence: Record<string, string[]> = { 'Cyber Security Fundamentals': ['Cyber Security internship — Marcello Tech'], 'C': ['Programming languages listed in resume'], 'Python': ['Programming languages listed in resume'], 'MySQL': ['Programming languages listed in resume'], 'Java': ['Programming languages listed in resume'], 'JavaScript': ['Programming languages listed in resume'] };
export type Episode = { code: string; title: string; description: string; tags: string[]; runtime: string; palette: Palette };
export type Season = { number: number; title: string; period: string; synopsis: string; episodes: Episode[] };
export const seasons: Season[] = [
 { number: 1, title: 'The Foundation', period: '2023 – 2026', synopsis: 'Bachelor of Computer Applications at Vailankanni Matha Arts and Science College.', episodes: [{ code: 'S01 E01', title: 'BCA Graduate', description: 'Completed Bachelor of Computer Applications in May 2026.', tags: ['BCA', '65%'], runtime: 'May 2023 – May 2026', palette: blue }] },
 { number: 2, title: 'Cyber Security', period: '2025', synopsis: 'Cyber Security internship experience with Marcello Tech.', episodes: [{ code: 'S02 E01', title: 'From Beginner to Expert', description: 'Cyber Security internship programme at Marcello Tech.', tags: ['Cyber Security', 'Internship'], runtime: '02 Jul – 01 Aug 2025', palette: red }] },
 { number: 3, title: 'Building & Learning', period: 'Academic Project', synopsis: 'A desktop utility application created using C# and .NET Framework 4.8.', episodes: [{ code: 'S03 E01', title: 'All-In-One Utility System', description: 'A single dashboard for everyday productivity tools.', tags: ['C#', '.NET 4.8'], runtime: 'Academic Project', palette: blue }] },
];
export type TopPick = { label: string; title: string; detail: string; palette: Palette };
export const topPicks: TopPick[] = [
 { label: 'Education', title: 'BCA', detail: 'Vailankanni Matha Arts and Science College', palette: blue },
 { label: 'Career focus', title: 'Networking', detail: 'Aspiring Network Engineer', palette: red },
 { label: 'Internship', title: 'Cyber Security', detail: 'Marcello Tech · July–August 2025', palette: blue },
 { label: 'Academic project', title: 'All-In-One Utility', detail: 'C# · .NET Framework 4.8', palette: red },
];
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };
export const introSlides: IntroSlide[] = [
 { kicker: 'Education', title: 'Bachelor of Computer Applications', lines: ['Vailankanni Matha Arts and Science College', 'May 2023 – May 2026'], chips: ['BCA · 65%'] },
 { kicker: 'Career Focus', title: 'Aspiring Network Engineer', lines: ['Networking fundamentals', 'Learning, troubleshooting and technical support'], chips: ['Networking', 'Cyber Security'] },
 { kicker: 'Internship', title: 'Cyber Security', lines: ['Marcello Tech · “From Beginner to Expert”', '02 July 2025 – 01 August 2025'] },
 { kicker: 'Project', title: 'All-In-One Utility System', lines: ['C# · .NET Framework 4.8', 'Calculations, notes, unit conversion, password generation and system information'] },
 { kicker: 'Webinar', title: 'AI & Generative AI', lines: ['International seminar · Sri Vasavi College, Erode', '26 July 2025'] },
 { kicker: 'Next Chapter', title: 'Keep Learning', lines: ['Networking · Cyber Security · Technical troubleshooting'] },
];
export type ProfileId = 'vikesh' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';
export const viewerProfiles: { id: ProfileId; name: string; blurb: string; color: string; order: SectionId[] }[] = [
 { id: 'vikesh', name: 'Vikesh', blurb: 'The complete portfolio', color: '#e5132b', order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'] },
 { id: 'recruiter', name: 'Recruiter', blurb: 'Resume, skills & experience first', color: '#4cc9ff', order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'] },
 { id: 'developer', name: 'Technical', blurb: 'Project & technical skills first', color: '#46e3a8', order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'] },
 { id: 'creative', name: 'Highlights', blurb: 'Journey & highlights first', color: '#ffb547', order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'] },
];
export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
 about: { nav: 'About', card: 'About Me', meta: 'Profile • Education', palette: blue }, journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Chapters`, palette: red }, originals: { nav: 'Projects', card: 'My Project', meta: `${projects.length} Academic Project`, palette: blue }, picks: { nav: 'Highlights', card: 'Highlights', meta: 'Career & education', palette: red }, skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: blue }, moments: { nav: 'Experience', card: 'Experience', meta: `${achievements.length} Activities`, palette: red }, story: { nav: 'Resume', card: 'My Resume', meta: 'View & download', palette: blue },
};
