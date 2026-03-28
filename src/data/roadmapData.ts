import { Roadmap } from '../types';

export const ROADMAP_DATA: Roadmap[] = [
  {
    id: 'btech-cs',
    course: 'B.Tech Computer Science 💻',
    steps: [
      { title: 'Year 1: Fundamentals', description: 'Focus on Mathematics, Physics, and Basic Programming (C/C++).', duration: '1 Year' },
      { title: 'Year 2: Core Subjects', description: 'Data Structures, Algorithms, Computer Organization, and Operating Systems.', duration: '1 Year' },
      { title: 'Year 3: Specialization', description: 'Database Management, Web Development, Software Engineering, and Electives.', duration: '1 Year' },
      { title: 'Year 4: Projects & Placement', description: 'Major Project, Internships, and Placement Preparation.', duration: '1 Year' }
    ]
  },
  {
    id: 'mbbs',
    course: 'MBBS 🩺',
    steps: [
      { title: 'Pre-Clinical', description: 'Anatomy, Physiology, and Biochemistry.', duration: '1.5 Years' },
      { title: 'Para-Clinical', description: 'Pathology, Microbiology, Pharmacology, and Forensic Medicine.', duration: '1.5 Years' },
      { title: 'Clinical', description: 'Medicine, Surgery, Pediatrics, OBG, and other specialties.', duration: '2 Years' },
      { title: 'Internship', description: 'Compulsory Rotatory Residential Internship (CRRI).', duration: '1 Year' }
    ]
  },
  {
    id: 'ca',
    course: 'Chartered Accountancy (CA) 📑',
    steps: [
      { title: 'CA Foundation', description: 'Entry-level exam covering Accounting, Law, and Economics.', duration: '6 Months' },
      { title: 'CA Intermediate', description: 'Eight subjects divided into two groups.', duration: '1 Year' },
      { title: 'Articleship', description: 'Practical training under a practicing CA.', duration: '3 Years' },
      { title: 'CA Final', description: 'Advanced level exam covering Financial Reporting, Audit, and Tax.', duration: '1 Year' }
    ]
  }
];
