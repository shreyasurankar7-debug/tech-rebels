export interface SubjectTopics {
  subject: string;
  topics: { title: string; importance: 'High' | 'Medium' | 'Low'; description: string }[];
}

export const IMPORTANT_TOPICS_DATA: SubjectTopics[] = [
  {
    subject: 'Physics ⚛️',
    topics: [
      { title: 'Thermodynamics', importance: 'High', description: 'Laws of thermodynamics, heat engines, and entropy.' },
      { title: 'Optics', importance: 'High', description: 'Reflection, refraction, lenses, and wave optics.' },
      { title: 'Electrostatics', importance: 'Medium', description: 'Electric charges, fields, and potential.' }
    ]
  },
  {
    subject: 'Mathematics 📐',
    topics: [
      { title: 'Calculus', importance: 'High', description: 'Differentiation, integration, and their applications.' },
      { title: 'Algebra', importance: 'High', description: 'Matrices, determinants, and quadratic equations.' },
      { title: 'Probability', importance: 'Medium', description: 'Basic probability, Bayes theorem, and distributions.' }
    ]
  },
  {
    subject: 'Biology 🧬',
    topics: [
      { title: 'Genetics', importance: 'High', description: 'Mendelian inheritance, DNA structure, and molecular biology.' },
      { title: 'Human Physiology', importance: 'High', description: 'Digestion, respiration, circulation, and nervous system.' },
      { title: 'Ecology', importance: 'Medium', description: 'Ecosystems, biodiversity, and environmental issues.' }
    ]
  }
];
