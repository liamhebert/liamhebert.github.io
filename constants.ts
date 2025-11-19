import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  basics: {
    name: "Liam Hebert",
    email: "liamhebert@gmail.com",
    tagline: "Researcher in Conversational AI & Recommender Systems",
  },
  socials: [
    {
      platform: "LinkedIn",
      url: "http://www.linkedin.com/in/liamhebert",
      icon: "linkedin",
      text: "linkedin.com/in/liamhebert"
    },
    {
      platform: "GitHub",
      url: "https://github.com/liamhebert",
      icon: "github",
      text: "github.com/liamhebert"
    },
    {
      platform: "Google Scholar",
      url: "#", // Placeholder as per PDF doesn't have full URL
      icon: "book-open",
      text: "Google Scholar"
    },
    {
      platform: "Email",
      url: "mailto:liamhebert@gmail.com",
      icon: "mail",
      text: "liamhebert@gmail.com"
    }
  ],
  history: [
    {
      period: "Jan 2026 – Present",
      role: "Research Scientist",
      company: "Google Research",
      description: "Research on Conversational Recommender Systems.",
      highlights: []
    },
    {
      period: "May 2025 – Aug 2025",
      role: "Research Intern, PhD",
      company: "Google Research",
      description: "Led research on Agentic Conversational Recommender Systems, employing RL for strategic tool use and conversational behaviours. Built a robust PyTorch framework for agentic SFT+RL (GRPO) training, used for many different projects internally, enabling distributed RL training of 27B+ LLMs.",
      highlights: ["Agentic Conversational Recommender Systems", "SFT+RL (GRPO) training", "distributed RL training of 27B+ LLMs"]
    },
    {
      period: "Dec 2023 – Aug 2024",
      role: "Student Researcher, PhD",
      company: "Google Research",
      description: "Led research in Conversational Recommender Systems and Multi-Modal Large Language Models, large-scale training and evaluation of novel 1B+ Generative and Retrieval LLMs using Jax. The initial 4-month internship was extended to 9 months due to strong performance and project importance. Resulted in three publications.",
      highlights: ["Multi-Modal Large Language Models", "1B+ Generative and Retrieval LLMs", "Jax"]
    },
    {
      period: "May 2022 – Aug 2022",
      role: "Machine Learning Research Intern",
      company: "Twitter",
      description: "Led research towards Twitter’s next-generation NLP Entity Linking service using Dense Retrieval, Transformers, PyTorch and Tensorflow, resulting in +18% end-to-end recall vs. production and a publication.",
      highlights: ["Dense Retrieval", "Transformers", "PyTorch", "Tensorflow", "+18% end-to-end recall"]
    }
  ],
  education: [
    {
      institution: "University of Waterloo",
      degree: "Ph.D in Computer Science",
      period: "Sep 2021 – Jan 2026",
      gpa: "95/100",
      details: [
        "Thesis: Multi-Modal Graph Discussion Transformers to Model Contextual Conversational Dynamics on Social Platforms.",
        "Advanced Courses: Reinforcement Learning, Information Retrieval, Advanced Distributed Systems, Advanced AI, Software Engineering for Big Data and AI, Deep Learning for Chemistry, Model Serving Systems for GenAI",
        "Expected Graduation: December 2025"
      ]
    },
    {
      institution: "Dalhousie University",
      degree: "B.CS in Computer Science",
      period: "Sep 2017 – Aug 2021",
      gpa: "4.18 / 4.30",
      details: [
        "First Class Honours"
      ]
    }
  ],
  skills: [
    {
      category: "Languages",
      items: ["Python", "Java", "SQL", "C/C++", "JavaScript"]
    },
    {
      category: "Frameworks",
      items: ["PyTorch", "Jax", "Huggingface", "PyTorch FSDP", "Apache Beam", "MapReduce", "Slurm"]
    },
    {
      category: "Research Areas",
      items: ["NLP", "Reinforcement Learning", "Graph Neural Networks", "Computer Vision", "Information Retrieval", "Recommender Systems", "Multi-Modal ML", "Federated Learning", "Agentic AI"]
    }
  ],
  achievements: [
    {
      year: "2025",
      title: "Nick Cercone Graduate Scholarship",
      organization: "IEEE"
    },
    {
      year: "2024",
      title: "Vanier Canada Graduate Scholarship",
      organization: "NSERC",
      description: "Canada's most prestigious graduate scholarship awarded based on Academic Excellence and Leadership.",
      value: "$150,000 + $30,000 support"
    },
    {
      year: "2024",
      title: "Ontario Graduate Scholarship (OGS)",
      organization: "University of Waterloo",
      description: "Declined"
    },
    {
      year: "2023",
      title: "1st Place Best Research Poster",
      organization: "Cheriton Research Symposium, UW"
    },
    {
      year: "2023",
      title: "Outstanding Reviewer",
      organization: "IEEE/WIC Int. Conf. on Web Intelligence"
    },
    {
      year: "2022",
      title: "Canada Graduate Scholarship - Masters (CGS-M)",
      organization: "NSERC",
      description: "Federally competitive scholarship for top Master's students.",
      value: "$22,500"
    },
    {
      year: "2022",
      title: "President's Graduate Scholarship (PGS)",
      organization: "University of Waterloo"
    },
    {
      year: "2021",
      title: "David R. Cheriton Scholarship",
      organization: "University of Waterloo",
      description: "Awarded to top graduate students based on Academic and Research excellence.",
      value: "$20,000"
    }
  ],
  publications: [
    {
      id: "1",
      authors: "L. Hebert, M. Kyriakidi, H. Pham, et al.",
      title: "Flare: Fusing language models and collaborative architectures for recommender enhancement",
      venue: "Workshop for Large Language Model Using Multi-modal Data for User Modeling (WWW)",
      year: "2025",
      type: "Conference"
    },
    {
      id: "2",
      authors: "L. Hebert, K. Sayana, A. Jash, et al.",
      title: "Persoma: Personalized soft prompt adapter architecture for personalized language prompting",
      venue: "Workshop on Generative AI for Recommender Systems and Personalization (KDD)",
      year: "2024",
      type: "Conference"
    },
    {
      id: "3",
      authors: "L. Hebert, G. Sahu, Y. Guo, et al.",
      title: "Multi-modal discussion transformer: Integrating text, images and graph transformers to detect hate speech on social media",
      venue: "Proceedings of the AAAI Conference on Artificial Intelligence (AAAI)",
      year: "2024",
      type: "Conference"
    },
    {
      id: "4",
      authors: "L. Hebert, L. Golab, P. Poupart, and R. Cohen",
      title: "Fedformer: Contextual federation with attention in reinforcement learning",
      venue: "The 22nd International Conference on Autonomous Agents and Multiagent Systems (AAMAS)",
      year: "2023",
      type: "Conference"
    },
    {
      id: "5",
      authors: "L. Hebert, L. Golab, and R. Cohen",
      title: "Predicting hateful discussions on reddit using graph transformer networks and communal context",
      venue: "IEEE/WIC/ACM International Conference on Web Intelligence and Intelligent Agent Technology (WI-IAT)",
      year: "2022",
      type: "Conference"
    },
    {
      id: "6",
      authors: "L. Hebert, R. Makki, S. Mishra, et al.",
      title: "Robust candidate generation for entity linking on short social media texts",
      venue: "Noisy User-generated Text (COLING)",
      year: "2022",
      type: "Conference"
    },
    {
      id: "J1",
      authors: "C. M. Stienstra, T. van Wieringen, L. Hebert, et al.",
      title: "A machine-learned \"chemical intuition\" to overcome spectroscopic data scarcity",
      venue: "Chemical Information and Modeling",
      year: "2025",
      type: "Journal"
    },
    {
      id: "J2",
      authors: "A. Esmaelizadeh, L. Hebert, S. Cotterill, et al.",
      title: "Infomod: Information-theoretic machine learning model diagnostics",
      venue: "Distributed and Parallel Databases",
      year: "2025",
      type: "Journal"
    },
    {
      id: "J3",
      authors: "C. Stienstra, L. Hebert, P. Thomas, and W. S. Hopkins",
      title: "Graphormer-ir: Graph transformers predict experimental ir spectra using highly specialized attention",
      venue: "Chemical Information and Modeling",
      year: "2023",
      type: "Journal"
    }
  ]
};