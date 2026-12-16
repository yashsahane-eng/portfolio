// Ensure "export" is present before "const resumeData"
export const resumeData = {
  name: "Yash Sahane",
  location: "Pune, India",
  email: "yashsahane.skncoe.entc@gmail.com",
  summary: "Web Application Developer Intern and certified Generative AI Professional with a focus on MERN stack and UI/UX design.",
  education: {
    college: "Smt. Kashibai Navale College Of Engineering, Pune",
    degree: "Bachelor of Engineering in Electronics and Telecommunication"
  }
};

export const experienceHistory = [
  {
    role: "Web Application Developer Intern",
    company: "Cordon Technologies Pvt. Ltd.",
    duration: "February 2025 – June 2025",
    details: [
      "Built a full-stack digital garage management system for a car service station client, eliminating paper-based processes.",
      "Developed responsive web and mobile interfaces using React.js and React Native with a strong focus on UI/UX design.",
      "Implemented backend functionality using Node.js and Firebase for real-time synchronization and push notifications."
    ]
  },
  {
    role: "UI/UX Intern",
    company: "CampusWing",
    duration: "September 2024 – December 2024",
    details: [
      "Designed intuitive user experiences for mobile applications using wireframes and high-fidelity Figma prototypes.",
      "Maintained and updated design systems and style guides for consistency across platforms.",
      "Conducted user research and usability testing to inform design decisions and improve workflows."
    ]
  }
];

// Also ensure these are exported for the other components
export const projects = [
  {
    title: "Digital Garage System",
    description: "Full-stack management platform improving operational efficiency by 35%.",
    tech: ["React.js", "Node.js", "MongoDB", "Firebase"],
    link: "#"
  },
  {
    title: "GitaFy",
    description: "AI-powered application using Gemini API for emotion analysis.",
    tech: ["React.js", "Node.js", "Gemini API"],
    link: "#"
  }
];

export const skillGroups = [
  {
    category: "Languages",
    skills: ["JavaScript", "Python", "C++", "SQL"]
  },
  {
    category: "Certifications",
    skills: ["AWS Cloud Practitioner", "Oracle Gen-AI Professional"]
  }
];