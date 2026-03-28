import { CareerOption } from '../types';

export const ACADEMIC_DATA: Record<string, any> = {
  '10th': {
    label: 'Secondary Education',
    science: {
      label: 'Science Stream 🧪',
      definition: 'The foundation of scientific inquiry, focusing on the laws of nature, matter, and life.',
      salary: '₹5L - ₹50L+ (Varies by specialization)',
      rating: 4.8,
      scope: 'Evergreen & Expanding',
      domains: ['Research', 'Engineering', 'Medicine', 'Technology', 'Space Science', 'Defense', 'Merchant Navy', 'Nuclear Physics', 'Genetics', 'Robotics', 'Forensic Science', 'Environmental Science', 'Biotechnology', 'Data Science'],
      colleges: ['IITs', 'NITs', 'AIIMS', 'IISER', 'BITS Pilani', 'VIT', 'SRM', 'IISc Bangalore', 'St. Stephens Delhi', 'Loyola College Chennai'],
      currentAffairs: ['Rise of Quantum Computing', 'Genomic Medicine Breakthroughs', 'Space Exploration (Mars/Moon Missions)', 'Sustainable Energy Innovations', 'Quantum Computing Breakthroughs', 'CRISPR Gene Editing'],
      subOptions: [
        { 
          label: 'PCM (Physics, Chemistry, Maths) 📐', 
          definition: 'A stream focusing on analytical and mathematical skills, leading to engineering and technology careers.',
          salary: '₹6L - ₹40L+',
          rating: 4.9,
          scope: 'Very High',
          domains: ['Engineering', 'Data Science', 'Physics', 'Architecture', 'Defense', 'Merchant Navy', 'Robotics', 'Cybersecurity', 'Aviation', 'Pure Maths', 'Physics Research', 'Actuarial Science', 'Data Analytics'],
          colleges: ['IIT Bombay', 'IIT Delhi', 'IIT Madras', 'NIT Trichy', 'BITS Pilani', 'COEP Pune', 'RVCE Bangalore'],
          currentAffairs: ['AI Integration in Engineering', 'Blockchain for Supply Chain', 'Electric Vehicle Infrastructure', 'Smart City Development'],
          subOptions: [
            { label: 'JEE (Joint Entrance Examination) 🏗️', definition: 'Gateway to IITs, NITs, and top engineering colleges in India.', salary: '₹12L - ₹1Cr+', rating: 5.0, scope: 'Elite', domains: ['Computer Science', 'AI/ML', 'Mechanical', 'Civil', 'Chemical', 'Aerospace', 'Electrical', 'Robotics', 'Cybersecurity'], colleges: ['IITs', 'NITs', 'IIITs'], currentAffairs: ['New JEE Exam Patterns', 'Increase in IIT Seats', 'Focus on Research-Based Learning'] },
            { label: 'MHTCET 🏛️', definition: 'State-level entrance for engineering and pharmacy in Maharashtra.', salary: '₹4L - ₹20L', rating: 4.5, scope: 'Regional High', domains: ['State Engineering Colleges', 'Pharmacy', 'Automobile Engineering'], colleges: ['COEP', 'VJTI', 'ICT Mumbai'], currentAffairs: ['Common Admission Process (CAP)', 'New Syllabus Alignment with JEE'] },
            { label: 'CUET (Maths) 📚', definition: 'Common entrance for central universities for B.Sc and other degrees.', salary: '₹3L - ₹15L', rating: 4.2, scope: 'National', domains: ['Pure Sciences', 'Research', 'Academic Teaching', 'Statistics', 'Actuarial Science'], colleges: ['DU', 'BHU', 'JNU', 'HCU'], currentAffairs: ['Standardization of University Admissions', 'Focus on Liberal Arts Integration'] },
            { label: 'Architecture (NATA) 🏛️', definition: 'Entrance for B.Arch courses focusing on design and structural planning.', salary: '₹5L - ₹25L', rating: 4.6, scope: 'Creative Tech', domains: ['Urban Planning', 'Interior Design', 'Sustainable Architecture', 'Landscape Design'], colleges: ['SPA Delhi', 'IIT Roorkee', 'CEPT Ahmedabad'], currentAffairs: ['Green Building Regulations', 'BIM (Building Information Modeling) Adoption'] }
          ]
        },
        { 
          label: 'PCB (Physics, Chemistry, Biology) 🧬', 
          definition: 'The path for medical, dental, and life science enthusiasts.',
          salary: '₹8L - ₹60L+',
          rating: 4.8,
          scope: 'Critical & High Demand',
          domains: ['Medicine', 'Biotechnology', 'Genetics', 'Healthcare', 'Veterinary', 'Physiotherapy', 'Forensic Science', 'Dentistry', 'Pharmacy', 'Microbiology', 'Physiotherapy', 'Veterinary Science', 'Agriculture'],
          colleges: ['AIIMS', 'CMC Vellore', 'MAMC Delhi', 'AFMC Pune', 'KGMU Lucknow', 'JIPMER Puducherry'],
          currentAffairs: ['Personalized Medicine', 'CRISPR Gene Editing', 'Telemedicine Growth', 'Global Health Security'],
          subOptions: [
            { label: 'NEET (National Eligibility cum Entrance Test) 🩺', definition: 'The primary gateway for MBBS and BDS courses in India.', salary: '₹10L - ₹80L+', rating: 5.0, scope: 'Vital', domains: ['Medicine', 'Surgery', 'Pediatrics', 'Cardiology', 'Neurology', 'Oncology'], colleges: ['AIIMS', 'JIPMER', 'MAMC'], currentAffairs: ['NEET-UG Reforms', 'Increase in Medical Seats', 'Next Exam Introduction'] },
            { label: 'Nursing (B.Sc) 🏥', definition: 'Professional healthcare path focusing on patient care and hospital management.', salary: '₹3L - ₹12L', rating: 4.3, scope: 'High Demand', domains: ['Clinical Nursing', 'Public Health', 'Critical Care', 'Midwifery'], colleges: ['AIIMS Nursing', 'RAK College of Nursing'], currentAffairs: ['Global Nursing Shortage', 'Advanced Practice Nursing Roles'] },
            { label: 'Pharmacy (B.Pharm) 💊', definition: 'Study of drugs and medicines, their chemistry and effects.', salary: '₹4L - ₹18L', rating: 4.4, scope: 'Pharmaceuticals', domains: ['Drug Research', 'Quality Control', 'Pharmacology', 'Clinical Research'], colleges: ['NIPER', 'Jamia Hamdard', 'BITS Pilani'], currentAffairs: ['Vaccine Development', 'Generic Drug Market Expansion'] },
            { label: 'Biotechnology 🧬', definition: 'Combining biology with technology for innovation in health and agriculture.', salary: '₹5L - ₹25L', rating: 4.7, scope: 'Future Tech', domains: ['Genetic Engineering', 'Bio-informatics', 'Food Tech', 'Marine Biology'], colleges: ['IIT Delhi (Biotech)', 'JNU', 'University of Hyderabad'], currentAffairs: ['Synthetic Biology', 'Bio-fuel Research'] }
          ]
        },
        { 
          label: 'PCMB (General Science) 🧪', 
          definition: 'A versatile path keeping both medical and engineering options open.',
          salary: '₹6L - ₹50L+',
          rating: 4.7,
          scope: 'Maximum Versatility',
          domains: ['Bio-Engineering', 'Research', 'Interdisciplinary Sciences', 'Environmental Science'],
          colleges: ['IISc Bangalore', 'IISERs', 'IITs'],
          currentAffairs: ['Interdisciplinary Research Grants', 'Climate Change Mitigation Tech'],
          subOptions: [
            { label: 'Biomedical Engineering 🦾', definition: 'Applying engineering principles to healthcare and biology.', salary: '₹7L - ₹35L', rating: 4.8, scope: 'Growing', domains: ['Medical Devices', 'Prosthetics', 'Imaging Systems', 'Tissue Engineering'], colleges: ['IIT Bombay', 'IIT Madras', 'VIT'], currentAffairs: ['3D Bioprinting', 'Wearable Health Tech'] },
            { label: 'Agriculture Science 🌾', definition: 'Scientific study of farming, crop production, and soil management.', salary: '₹4L - ₹20L', rating: 4.1, scope: 'Essential', domains: ['Agri-Tech', 'Food Security', 'Soil Science', 'Plant Pathology'], colleges: ['IARI Delhi', 'GBPUAT Pantnagar', 'TNAU Coimbatore'], currentAffairs: ['Precision Farming', 'Vertical Farming Adoption'] }
          ]
        }
      ]
    },
    commerce: {
      label: 'Commerce Stream 💰',
      definition: 'The study of business, trade, finance, and the economy.',
      salary: '₹4L - ₹45L+',
      rating: 4.6,
      scope: 'Global Business Hub',
      domains: ['Finance', 'Accounting', 'Management', 'Law', 'Banking', 'Actuarial Science', 'Stock Market', 'Insurance', 'Entrepreneurship', 'E-commerce', 'International Trade', 'Taxation', 'Supply Chain Management', 'Fintech', 'Risk Management', 'Corporate Law', 'Auditing', 'Economic Research'],
      colleges: ['SRCC Delhi', 'LSR Delhi', 'St. Xavier\'s Mumbai', 'Loyola Chennai', 'IIMs (Integrated)', 'Christ University Bangalore', 'NMIMS Mumbai', 'SSCBS Delhi', 'Hansraj College Delhi'],
      currentAffairs: ['Fintech Revolution', 'Global Economic Shifts', 'ESG Investing', 'Digital Currency (CBDC)', 'Global Supply Chain Shifts', 'GST Reforms 2024', 'Rise of Sustainable Finance', 'AI in Financial Auditing'],
      subOptions: [
        { label: 'CA (Chartered Accountancy) 📑', definition: 'The gold standard in accounting and financial auditing.', salary: '₹8L - ₹60L+', rating: 5.0, scope: 'Elite Finance', domains: ['Auditing', 'Taxation', 'Corporate Finance', 'Investment Banking', 'Risk Management'], colleges: ['ICAI (Institute of Chartered Accountants of India)'], currentAffairs: ['New CA Curriculum 2024', 'GST Reforms', 'International Accounting Standards'] },
        { label: 'CS (Company Secretary) ⚖️', definition: 'Focuses on corporate law, governance, and secretarial practices.', salary: '₹6L - ₹30L', rating: 4.5, scope: 'Corporate Compliance', domains: ['Legal Advisory', 'Board Management', 'Corporate Governance', 'Compliance Audit'], colleges: ['ICSI (Institute of Company Secretaries of India)'], currentAffairs: ['Company Law Amendments', 'Corporate Social Responsibility (CSR) Norms'] },
        { label: 'BBA/BMS 💼', definition: 'Management degrees focusing on business administration and leadership.', salary: '₹4L - ₹25L', rating: 4.4, scope: 'Managerial', domains: ['Marketing', 'HR', 'Operations', 'Finance', 'Entrepreneurship'], colleges: ['IIM Rohtak (IPM)', 'NMIMS Mumbai', 'SSCBS Delhi'], currentAffairs: ['Gig Economy Management', 'Digital Transformation in Business'] },
        { label: 'Banking & Finance 🏦', definition: 'Specialized path for careers in public and private sector banks.', salary: '₹5L - ₹20L', rating: 4.3, scope: 'Stable', domains: ['Investment Banking', 'Retail Banking', 'Risk Management', 'Wealth Management'], colleges: ['NIBM Pune', 'IIBF'], currentAffairs: ['Digital Banking Units (DBUs)', 'RBI Monetary Policy Changes'] }
      ]
    },
    arts: {
      label: 'Arts & Humanities 🎨',
      definition: 'Exploration of human society, culture, history, and creative expression.',
      salary: '₹3L - ₹30L+',
      rating: 4.5,
      scope: 'Creative & Social Impact',
      domains: ['Design', 'Journalism', 'Psychology', 'Law', 'Civil Services', 'Archaeology', 'Sociology', 'Literature', 'History', 'Political Science', 'Fine Arts', 'Performing Arts', 'Anthropology', 'International Relations', 'Linguistics', 'Philosophy', 'Public Policy', 'Criminology'],
      colleges: ['St. Stephen\'s Delhi', 'LSR Delhi', 'Miranda House', 'TISS Mumbai', 'JNU', 'NID Ahmedabad', 'NLUs', 'Fergusson College Pune', 'Ramjas College Delhi', 'Presidency University Kolkata'],
      currentAffairs: ['Digital Humanities', 'Social Justice Movements', 'Preservation of Cultural Heritage', 'Mental Health Awareness', 'Global Geopolitical Shifts', 'Impact of AI on Creative Writing', 'New Education Policy (NEP) Focus on Liberal Arts'],
      subOptions: [
        { label: 'Law (Integrated LLB) ⚖️', definition: 'Professional legal studies covering civil, criminal, and corporate law.', salary: '₹6L - ₹40L+', rating: 4.8, scope: 'High Status', domains: ['Litigation', 'Corporate Law', 'Judiciary', 'Legal Tech', 'Cyber Law'], colleges: ['NLUs (NLSIU, NALSAR)', 'GLC Mumbai', 'ILS Pune'], currentAffairs: ['New Criminal Laws (BNS)', 'Legal Tech Startups', 'Environmental Law Focus'] },
        { label: 'Design (NID/NIFT) 👗', definition: 'Creative path focusing on fashion, product, and communication design.', salary: '₹5L - ₹35L', rating: 4.7, scope: 'Creative Industry', domains: ['Fashion Design', 'UX/UI Design', 'Graphic Design', 'Interior Design', 'Product Design'], colleges: ['NID Ahmedabad', 'NIFT Delhi', 'IIT Bombay (IDC)'], currentAffairs: ['Sustainable Fashion', 'AI in Creative Design', 'Metaverse Design'] },
        { label: 'Mass Communication 🎙️', definition: 'Study of media, journalism, advertising, and public relations.', salary: '₹4L - ₹25L', rating: 4.4, scope: 'Media Boom', domains: ['Journalism', 'Digital Marketing', 'PR', 'Broadcasting', 'Film Making'], colleges: ['IIMC Delhi', 'XIC Mumbai', 'AJK MCRC Jamia'], currentAffairs: ['Digital Media Regulations', 'Rise of Independent Journalism', 'Podcast Industry Growth'] },
        { label: 'Psychology 🧠', definition: 'Scientific study of the human mind and behavior.', salary: '₹4L - ₹20L', rating: 4.6, scope: 'Growing Need', domains: ['Clinical Psychology', 'Counseling', 'Organizational Behavior', 'Child Psychology'], colleges: ['TISS', 'DU', 'Christ University'], currentAffairs: ['Workplace Well-being Programs', 'Neuropsychology Research'] }
      ]
    },
    polytechnic: {
      label: 'Polytechnic (Diploma) 🛠️',
      definition: 'Technical education focusing on practical skills and industry readiness.',
      salary: '₹2L - ₹10L',
      rating: 4.0,
      scope: 'Industrial Demand',
      domains: ['Mechanical', 'Electrical', 'Civil', 'Computer Science', 'Electronics', 'Chemical'],
      colleges: ['Government Polytechnic Mumbai', 'Pusa Polytechnic Delhi', 'S.J. Polytechnic Bangalore'],
      currentAffairs: ['Skill India Mission', 'Industry 4.0 Integration in Vocational Training'],
      subOptions: [
        { label: 'Mechanical Diploma ⚙️', definition: 'Practical training in machinery, tools, and manufacturing.', salary: '₹2.5L - ₹8L', rating: 4.1, scope: 'Manufacturing', domains: ['Automobile', 'Production', 'Maintenance', 'HVAC'], colleges: ['Govt Polytechnic Pune', 'VPM Polytechnic'], currentAffairs: ['Automation in Manufacturing', 'CNC Machining Skills'] },
        { label: 'Computer Diploma 💻', definition: 'Foundational skills in software, hardware, and networking.', salary: '₹3L - ₹12L', rating: 4.3, scope: 'IT Support', domains: ['Web Dev', 'Hardware Maintenance', 'Networking', 'Database Management'], colleges: ['Govt Polytechnic Thane', 'Thakur Polytechnic'], currentAffairs: ['Cloud Computing Basics', 'Cybersecurity Awareness'] }
      ]
    }
  },
  '12th': {
    label: 'Higher Secondary',
    science: {
      label: 'Science Stream 🧪',
      definition: 'The path for students who pursued PCM, PCB, or PCMB in 12th grade, leading to technical and medical professions.',
      salary: '₹6L - ₹2Cr+',
      rating: 4.9,
      scope: 'Highest Innovation & Demand',
      domains: ['Engineering', 'Medicine', 'Pure Sciences', 'Architecture', 'Aviation', 'Defense', 'Data Science', 'Biotechnology'],
      colleges: ['IITs', 'AIIMS', 'IISc', 'NITs', 'BITS Pilani', 'CMC Vellore'],
      currentAffairs: ['AI-Driven Research', 'Space Tech Boom', 'Personalized Healthcare', 'Quantum Computing'],
      subOptions: [
        { 
          label: 'Engineering (B.Tech/BE) 🚀', 
          definition: 'Advanced technical studies in various branches of engineering focusing on innovation and problem solving.',
          salary: '₹6L - ₹1.5Cr+',
          rating: 4.9,
          scope: 'Global Tech Leader',
          domains: ['CS', 'AI/ML', 'Mechanical', 'Civil', 'Electronics', 'Aerospace', 'Data Science', 'Cybersecurity', 'Robotics', 'Quantum Engineering', 'Environmental Engineering', 'Petroleum', 'Chemical', 'Biotechnology'],
          colleges: ['IITs', 'NITs', 'BITS Pilani', 'IIITs', 'DTU', 'COEP', 'RVCE Bangalore', 'ICT Mumbai'],
          currentAffairs: ['AI-First Engineering', 'Quantum Supremacy Research', 'Sustainable Infrastructure', 'Semiconductor Mission India', '6G Communication Research'],
          subOptions: [
            { label: 'Computer Science (CS) 💻', definition: 'Study of computation, software systems, and algorithms.', salary: '₹10L - ₹1Cr+', rating: 5.0, scope: 'Highest', domains: ['Software Engineering', 'Cloud Computing', 'Cybersecurity', 'Full Stack Dev', 'Distributed Systems', 'DevOps'], colleges: ['IIT Bombay', 'IIT Delhi', 'IIIT Hyderabad'], currentAffairs: ['Generative AI Impact', 'Web3 Development', 'Edge Computing'] },
            { label: 'Artificial Intelligence & ML 🤖', definition: 'Specialized field focusing on intelligent systems and data patterns.', salary: '₹12L - ₹1.2Cr+', rating: 5.0, scope: 'Future Prime', domains: ['Data Science', 'Neural Networks', 'Robotics', 'NLP', 'Computer Vision', 'Reinforcement Learning'], colleges: ['IIT Hyderabad', 'IIT Madras', 'IISc'], currentAffairs: ['Large Language Models (LLMs)', 'Autonomous Systems', 'AI Ethics'] },
            { label: 'Mechanical Engineering ⚙️', definition: 'Design and manufacturing of physical systems and machines.', salary: '₹5L - ₹30L', rating: 4.4, scope: 'Core Industry', domains: ['Automotive', 'Aerospace', 'Robotics', 'Manufacturing', 'Thermal Sciences', 'Mechatronics'], colleges: ['IIT Kanpur', 'IIT Madras', 'NIT Surathkal'], currentAffairs: ['Electric Vehicle Design', 'Addictive Manufacturing (3D Printing)'] },
            { label: 'Civil Engineering 🏗️', definition: 'Planning and construction of infrastructure like buildings and bridges.', salary: '₹4L - ₹25L', rating: 4.2, scope: 'Infrastructure', domains: ['Structural Design', 'Urban Development', 'Transport Engineering', 'Geotechnical Engineering', 'Water Resource Management'], colleges: ['IIT Roorkee', 'IIT Delhi', 'NIT Warangal'], currentAffairs: ['Smart Infrastructure', 'Earthquake Resistant Design'] }
          ]
        },
        {
          label: 'Aviation & Aerospace ✈️',
          definition: 'Careers in flying, aircraft maintenance, and aerospace engineering.',
          salary: '₹12L - ₹80L+',
          rating: 4.8,
          scope: 'High Growth',
          domains: ['Commercial Pilot', 'Aircraft Maintenance', 'Aerospace Engineering', 'Air Traffic Control', 'Ground Staff'],
          colleges: ['IGRUA', 'NFTI', 'IIAEIT', 'IIT Madras (Aerospace)'],
          currentAffairs: ['Sustainable Aviation Fuel', 'Drone Delivery Networks', 'Space Tourism']
        },
        {
          label: 'Merchant Navy 🚢',
          definition: 'Commercial shipping industry involving transport of goods across oceans.',
          salary: '₹8L - ₹50L+ (Tax Free)',
          rating: 4.7,
          scope: 'Global Trade',
          domains: ['Nautical Science', 'Marine Engineering', 'Electro-Technical Officer'],
          colleges: ['IMU Chennai', 'T.S. Rahaman', 'Tolani Maritime Institute'],
          currentAffairs: ['Autonomous Ships', 'Green Shipping Corridors']
        },
        {
          label: 'Defense Services ⚔️',
          definition: 'Serving in the Army, Navy, or Air Force through various entry schemes.',
          salary: '₹8L - ₹25L (Plus Benefits)',
          rating: 5.0,
          scope: 'National Pride',
          domains: ['Army', 'Navy', 'Air Force', 'Technical Entry', 'Medical Corps'],
          colleges: ['NDA Khadakwasla', 'IMA Dehradun', 'AFA Dundigal'],
          currentAffairs: ['Agnipath Scheme', 'Indigenization of Defense Equipment']
        },
        { 
          label: 'Medical (MBBS/BDS) 🩺', 
          definition: 'Professional degrees in medicine and dental surgery focusing on human health and clinical practice.',
          salary: '₹12L - ₹2Cr+',
          rating: 5.0,
          scope: 'Noble & Vital',
          domains: ['General Medicine', 'Surgery', 'Pediatrics', 'Cardiology', 'Radiology', 'Pathology', 'Psychiatry', 'Dermatology', 'Neurology', 'Oncology'],
          colleges: ['AIIMS', 'MAMC', 'CMC Vellore', 'JIPMER', 'AFMC', 'KGMU'],
          currentAffairs: ['Digital Health Records', 'Robotic Surgery Adoption', 'New Medical Education Policy', 'AI in Diagnostics'],
          subOptions: [
            { label: 'MBBS 🩺', definition: 'Bachelor of Medicine and Bachelor of Surgery.', salary: '₹15L - ₹2Cr+', rating: 5.0, scope: 'Ultimate', domains: ['Clinical Practice', 'Specialized Surgery', 'Research', 'Hospital Administration', 'Public Health'], colleges: ['AIIMS Delhi', 'KGMU'], currentAffairs: ['Next Exam Implementation', 'Rural Service Bonds'] },
            { label: 'BDS 🦷', definition: 'Bachelor of Dental Surgery, focusing on oral health.', salary: '₹6L - ₹40L', rating: 4.5, scope: 'Specialized', domains: ['Orthodontics', 'Oral Surgery', 'Cosmetic Dentistry', 'Periodontics', 'Endodontics'], colleges: ['MAIDS Delhi', 'Government Dental College Mumbai'], currentAffairs: ['Digital Dentistry', 'Laser Dental Treatments'] }
          ]
        },
        {
          label: 'Pure Sciences (B.Sc) 🔬',
          definition: 'Theoretical and experimental study of natural sciences.',
          salary: '₹4L - ₹30L',
          rating: 4.3,
          scope: 'Research Focused',
          domains: ['Physics', 'Chemistry', 'Mathematics', 'Statistics', 'Astrophysics', 'Genetics', 'Microbiology', 'Forensic Science', 'Geology'],
          colleges: ['IISc', 'IISERs', 'St. Stephens', 'Loyola College', 'Miranda House'],
          currentAffairs: ['Quantum Materials', 'Climate Modeling', 'Genomic Sequencing']
        }
      ]
    },
    commerce: {
      label: 'Commerce Stream 💰',
      definition: 'The path for students who pursued Commerce in 12th, focusing on finance, business, and trade.',
      salary: '₹5L - ₹1Cr+',
      rating: 4.7,
      scope: 'Global Economy Hub',
      domains: ['Accounting', 'Finance', 'Management', 'Law', 'Actuarial Science'],
      colleges: ['SRCC', 'LSR', 'St. Xavier\'s', 'IIMs (Integrated)'],
      currentAffairs: ['Fintech Boom', 'Global Tax Reforms', 'ESG Reporting'],
      subOptions: [
        { label: 'CA (Chartered Accountancy) 📑', definition: 'Elite professional accounting and auditing.', salary: '₹8L - ₹60L+', rating: 5.0, scope: 'High Demand', domains: ['Auditing', 'Taxation', 'Corporate Finance'], colleges: ['ICAI'], currentAffairs: ['New CA Course 2024', 'GST 2.0'] },
        { label: 'CS (Company Secretary) ⚖️', definition: 'Focuses on corporate law and governance.', salary: '₹6L - ₹35L', rating: 4.5, scope: 'Corporate Governance', domains: ['Legal Advisory', 'Compliance'], colleges: ['ICSI'], currentAffairs: ['New Companies Act Norms'] },
        { label: 'CMA (Cost & Management Accountancy) 📊', definition: 'Focuses on cost management and strategic planning.', salary: '₹6L - ₹30L', rating: 4.4, scope: 'Industrial Finance', domains: ['Cost Audit', 'Management Accounting'], colleges: ['ICMAI'], currentAffairs: ['Supply Chain Cost Optimization'] },
        { label: 'B.Com (Honours) 📈', definition: 'Foundational degree in commerce and business studies.', salary: '₹4L - ₹20L', rating: 4.2, scope: 'Versatile', domains: ['Accounting', 'Economics', 'Business Law'], colleges: ['SRCC', 'Hansraj', 'LSR'], currentAffairs: ['Digital Commerce Growth'] },
        { label: 'BBA/BMS 💼', definition: 'Management-focused undergraduate degrees.', salary: '₹5L - ₹25L', rating: 4.5, scope: 'Managerial', domains: ['Marketing', 'HR', 'Finance', 'Operations'], colleges: ['IIM Rohtak', 'NMIMS', 'SSCBS'], currentAffairs: ['Startup Ecosystem Growth'] }
      ]
    },
    arts: {
      label: 'Arts & Humanities 🎨',
      definition: 'The path for students who pursued Arts in 12th, focusing on social sciences, creative arts, and law.',
      salary: '₹4L - ₹50L+',
      rating: 4.6,
      scope: 'Creative & Social Impact',
      domains: ['Law', 'Design', 'Psychology', 'Journalism', 'Civil Services'],
      colleges: ['NLUs', 'NID', 'TISS', 'St. Stephens'],
      currentAffairs: ['Digital Humanities', 'Social Policy Reforms', 'Creative Economy'],
      subOptions: [
        { label: 'Law (Integrated LLB) ⚖️', definition: '5-year professional legal degree.', salary: '₹6L - ₹40L+', rating: 4.8, scope: 'High Status', domains: ['Corporate Law', 'Litigation', 'Legal Tech'], colleges: ['NLSIU', 'NALSAR', 'WBNUJS'], currentAffairs: ['New Criminal Laws', 'AI in Legal Research'] },
        { label: 'Design (B.Des) 👗', definition: 'Creative professional degree in design.', salary: '₹5L - ₹35L', rating: 4.7, scope: 'Creative Industry', domains: ['UX/UI', 'Fashion', 'Product Design'], colleges: ['NID', 'IITB IDC', 'NIFT'], currentAffairs: ['Sustainable Design', 'AR/VR in Design'] },
        { label: 'Mass Communication 🎙️', definition: 'Study of media, journalism, and broadcasting.', salary: '₹4L - ₹25L', rating: 4.4, scope: 'Media Boom', domains: ['Journalism', 'PR', 'Digital Media'], colleges: ['IIMC', 'XIC', 'AJK MCRC'], currentAffairs: ['Digital Media Regulations'] },
        { label: 'Liberal Arts 📚', definition: 'Interdisciplinary study of humanities and sciences.', salary: '₹5L - ₹30L', rating: 4.5, scope: 'Evolving', domains: ['Philosophy', 'Sociology', 'International Relations'], colleges: ['Ashoka University', 'Flame', 'Jindal Global'], currentAffairs: ['Critical Thinking Focus'] }
      ]
    }
  },
  'pg': {
    label: 'Post-Graduate Studies',
    mba: {
      label: 'MBA (Master of Business Administration) 💼',
      definition: 'Advanced management degree for leadership and strategic roles in the global business landscape.',
      salary: '₹15L - ₹2Cr+',
      rating: 4.9,
      scope: 'Corporate Leadership',
      domains: ['Finance', 'Marketing', 'Strategy', 'Consulting', 'Operations', 'HR', 'Business Analytics', 'Supply Chain', 'International Business'],
      colleges: ['IIM Ahmedabad', 'IIM Bangalore', 'IIM Calcutta', 'XLRI', 'FMS Delhi', 'ISB', 'SPJIMR'],
      currentAffairs: ['Data-Driven Decision Making', 'Remote Leadership Trends', 'Sustainable Business Practices', 'AI in Management'],
      subOptions: [
        { label: 'IIMs (CAT) 🎓', definition: 'Top-tier management institutes in India.', salary: '₹25L - ₹1.5Cr+', rating: 5.0, scope: 'Elite Corporate', domains: ['Investment Banking', 'Management Consulting', 'Venture Capital', 'Product Management', 'Strategy'], colleges: ['IIM A, B, C'], currentAffairs: ['Record Placements', 'New Executive MBA Programs'] },
        { label: 'International MBA 🌍', definition: 'Global management perspective from top international schools.', salary: '₹80L - ₹3Cr+', rating: 5.0, scope: 'Global Elite', domains: ['Global Strategy', 'Multinational Leadership', 'International Finance', 'Global Supply Chain'], colleges: ['Harvard', 'Stanford', 'INSEAD', 'Wharton', 'LBS'], currentAffairs: ['Global Talent Mobility', 'Cross-Border Business Ethics'] }
      ]
    },
    mtech: {
      label: 'M.Tech (Master of Technology) 🔬',
      definition: 'Specialized technical degree focusing on research and advanced engineering for technical mastery.',
      salary: '₹10L - ₹60L+',
      rating: 4.7,
      scope: 'Research & Innovation',
      domains: ['VLSI', 'Data Science', 'Thermal Engineering', 'Structural Engineering', 'Nanotechnology', 'Renewable Energy', 'Embedded Systems', 'Robotics', 'AI/ML'],
      colleges: ['IITs', 'IISc', 'NITs', 'IIITs', 'BITS Pilani'],
      currentAffairs: ['R&D Incentives', 'Industry-Academia Collaboration', 'Tech Transfer Initiatives', 'Semiconductor Mission'],
      subOptions: [
        { label: 'Computer Science & AI 🤖', definition: 'Advanced specialization in AI, ML, and high-performance computing.', salary: '₹15L - ₹80L', rating: 4.9, scope: 'Prime', domains: ['Deep Learning', 'Cloud Architecture', 'Cybersecurity'], colleges: ['IIT Bombay', 'IISc'], currentAffairs: ['Generative AI Research'] },
        { label: 'VLSI & Embedded Systems 🔌', definition: 'Focus on chip design and hardware-software integration.', salary: '₹12L - ₹50L', rating: 4.8, scope: 'High Demand', domains: ['Chip Design', 'IoT', 'Hardware Security'], colleges: ['IIT Madras', 'IIT Delhi'], currentAffairs: ['India Semiconductor Mission'] }
      ]
    },
    msc: {
      label: 'M.Sc (Master of Science) 🧪',
      definition: 'Advanced theoretical and research-based study in pure and applied sciences.',
      salary: '₹6L - ₹40L',
      rating: 4.5,
      scope: 'Academic & Research',
      domains: ['Physics', 'Chemistry', 'Mathematics', 'Biotechnology', 'Data Science'],
      colleges: ['IISc', 'TIFR', 'IITs', 'DU'],
      currentAffairs: ['Interdisciplinary Research', 'Space Science Missions']
    },
    ma: {
      label: 'M.A (Master of Arts) 📚',
      definition: 'Advanced study in humanities, social sciences, and creative arts.',
      salary: '₹5L - ₹35L',
      rating: 4.4,
      scope: 'Social & Cultural Impact',
      domains: ['Economics', 'Psychology', 'International Relations', 'Sociology'],
      colleges: ['JNU', 'DSE', 'TISS', 'HCU'],
      currentAffairs: ['Public Policy Shifts', 'Global Geopolitics']
    },
    phd: {
      label: 'Ph.D (Doctor of Philosophy) 🎓',
      definition: 'The highest level of academic degree focusing on original research and contribution to knowledge.',
      salary: '₹8L - ₹50L+ (Stipend/Salary)',
      rating: 4.8,
      scope: 'Academic Excellence',
      domains: ['All Academic Fields'],
      colleges: ['Top Global Universities', 'IITs', 'IISc', 'JNU'],
      currentAffairs: ['Open Access Publishing', 'Interdisciplinary Research Grants']
    }
  }
};

export const INTERESTS_DATA: CareerOption[] = [
  {
    label: 'Digital Arts & Design 🎨',
    description: 'Master the visual language of the digital age.',
    definition: 'A blend of creativity and technology to communicate ideas through visual content.',
    salary: '₹5L - ₹40L+',
    rating: 4.7,
    scope: 'High Demand in Tech & Media',
    domains: ['UX/UI Design', 'Motion Graphics', '3D Modeling', 'Brand Identity', 'Game Design', 'VFX', 'AR/VR Design', 'Illustration', 'Typography', 'Data Visualization'],
    colleges: ['NID Ahmedabad', 'IIT Bombay (IDC)', 'Srishti Manipal Institute', 'MIT Institute of Design', 'Pearl Academy', 'ISDI Mumbai'],
    currentAffairs: ['Generative AI in Design Workflows', 'Metaverse Visual Identity', 'Sustainable Design Practices', 'Inclusive Design Standards'],
    subOptions: [
      { label: 'UX/UI Design 📱', definition: 'Designing seamless digital experiences for apps and websites.', salary: '₹8L - ₹35L', rating: 4.9, scope: 'Tech Essential', domains: ['Product Design', 'User Research', 'Interaction Design', 'Prototyping', 'Usability Testing'], colleges: ['NID', 'IIT Guwahati', 'IIIT Bangalore'], currentAffairs: ['Accessibility in Design', 'Voice UI (VUI)', 'AI-Driven Personalization'] },
      { label: 'Animation 🎬', definition: 'Creating moving images for films, games, and advertising.', salary: '₹4L - ₹30L', rating: 4.6, scope: 'Entertainment', domains: ['VFX', 'Character Design', 'Storyboarding', 'Rigging', '3D Animation', '2D Animation'], colleges: ['MAAC', 'Arena Animation', 'FTII Pune', 'SRFTI Kolkata'], currentAffairs: ['Real-time Rendering (Unreal Engine)', 'AI-Assisted Animation', 'Virtual Production'] }
    ]
  },
  {
    label: 'Content Creation 📹',
    description: 'Build your brand and influence the world.',
    definition: 'Producing engaging material for digital platforms to inform, entertain, or inspire.',
    salary: '₹2L - ₹5Cr+ (Highly variable)',
    rating: 4.5,
    scope: 'The Creator Economy',
    domains: ['YouTube', 'Podcasting', 'Blogging', 'Social Media Strategy', 'Influencer Marketing', 'Copywriting', 'Scriptwriting', 'Community Management'],
    colleges: ['IIMC Delhi', 'MICA Ahmedabad', 'Symbiosis (SIMC)', 'XIC Mumbai', 'Asian College of Journalism'],
    currentAffairs: ['Short-form Video Dominance', 'Monetization Diversity', 'AI Content Tools', 'Creator Burnout Awareness'],
    subOptions: [
      { label: 'Video Production 🎥', definition: 'End-to-end creation of video content for various platforms.', salary: '₹5L - ₹50L', rating: 4.7, scope: 'Digital Media', domains: ['Editing', 'Cinematography', 'Scriptwriting', 'Color Grading', 'Sound Design'], colleges: ['FTII', 'SRFTI', 'Whistling Woods'], currentAffairs: ['Vertical Video Trends', '4K/8K Production', 'Mobile Filmmaking'] },
      { label: 'Digital Marketing 📈', definition: 'Strategic promotion of brands using digital channels.', salary: '₹4L - ₹25L', rating: 4.4, scope: 'Business Growth', domains: ['SEO', 'SMM', 'Analytics', 'Email Marketing', 'Performance Marketing', 'Growth Hacking'], colleges: ['MICA', 'IIDE', 'Digital Vidya'], currentAffairs: ['Privacy-First Marketing', 'AI Personalization', 'Zero-Party Data'] }
    ]
  },
  {
    label: 'Music & Audio 🎵',
    description: 'The science and art of sound.',
    definition: 'Exploring the creation, production, and engineering of musical and audio content.',
    salary: '₹3L - ₹1Cr+',
    rating: 4.6,
    scope: 'Global Entertainment',
    domains: ['Music Production', 'Sound Engineering', 'Composition', 'DJing', 'Audio Post-Production', 'Acoustics', 'Music Therapy', 'Sound Design for Games'],
    colleges: ['KM Music Conservatory', 'True School of Music', 'FTII', 'SAE Institute', 'Whistling Woods'],
    currentAffairs: ['Spatial Audio (Dolby Atmos)', 'AI-Generated Music Tools', 'Independent Artist Boom', 'Live Streaming Concerts'],
    subOptions: [
      { label: 'Sound Engineering 🎧', definition: 'Technical mastery of sound recording, mixing, and reproduction.', salary: '₹6L - ₹40L', rating: 4.8, scope: 'Technical Creative', domains: ['Live Sound', 'Studio Recording', 'Post-Production', 'Game Audio', 'Mastering'], colleges: ['SAE Institute', 'Whistling Woods', 'Government Film & TV Institute'], currentAffairs: ['Remote Mixing Workflows', 'Immersive Audio', 'AI Noise Reduction'] }
    ]
  },
  {
    label: 'Photography 📸',
    description: 'Capturing moments and telling stories through lenses.',
    definition: 'The art and practice of creating durable images by recording light.',
    salary: '₹3L - ₹50L+',
    rating: 4.4,
    scope: 'Commercial & Artistic',
    domains: ['Fashion Photography', 'Wildlife Photography', 'Photojournalism', 'Wedding Photography', 'Product Photography', 'Fine Art Photography', 'Architectural Photography', 'Drone Photography'],
    colleges: ['Light and Life Academy', 'National Institute of Photography', 'Shari Academy', 'JJ School of Art'],
    currentAffairs: ['Computational Photography', 'NFTs for Photographers', 'Mirrorless Camera Revolution', 'AI Image Enhancement']
  }
];
