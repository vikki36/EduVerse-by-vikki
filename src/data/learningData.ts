export interface Topic {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  videoUrl?: string;
  content: string;
  categoryId: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  topicCount: number;
}

export const categories: Category[] = [
  {
    id: "science",
    name: "Science",
    description: "Explore the wonders of natural phenomena and scientific discoveries",
    icon: "Atom",
    color: "from-primary/20 to-accent",
    topicCount: 4
  },
  {
    id: "technology",
    name: "Technology",
    description: "Discover cutting-edge innovations shaping our digital world",
    icon: "Cpu",
    color: "from-chart-2/20 to-chart-3/20",
    topicCount: 4
  },
  {
    id: "space",
    name: "Space",
    description: "Journey through the cosmos and unravel mysteries of the universe",
    icon: "Rocket",
    color: "from-chart-4/20 to-primary/20",
    topicCount: 4
  },
  {
    id: "history",
    name: "History",
    description: "Travel back in time to understand civilizations and events",
    icon: "Landmark",
    color: "from-chart-5/20 to-secondary/20",
    topicCount: 4
  },
  {
    id: "engineering",
    name: "Engineering",
    description: "Learn how we design and build the world around us",
    icon: "Wrench",
    color: "from-chart-1/20 to-chart-2/20",
    topicCount: 4
  }
];

export const topics: Topic[] = [
  // Science Topics
  {
    id: "quantum-physics",
    title: "Quantum Physics Basics",
    description: "Understanding particles at the smallest scales",
    imageUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800",
    videoUrl: "https://www.youtube.com/watch?v=quantum",
    content: "Quantum physics describes the behavior of matter and energy at the molecular, atomic, nuclear, and even smaller levels. At this scale, particles behave in ways that seem strange compared to everyday experience. Key concepts include wave-particle duality, superposition, and quantum entanglement.",
    categoryId: "science"
  },
  {
    id: "cell-biology",
    title: "Cell Biology",
    description: "The building blocks of all living organisms",
    imageUrl: "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=800",
    content: "Cells are the fundamental units of life. Every living organism is made up of cells, from single-celled bacteria to complex multicellular organisms like humans. Understanding cell structure and function is crucial to biology, medicine, and biotechnology.",
    categoryId: "science"
  },
  {
    id: "chemistry-reactions",
    title: "Chemical Reactions",
    description: "How substances transform and interact",
    imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800",
    content: "Chemical reactions involve the transformation of substances through the breaking and forming of chemical bonds. Understanding reactions helps us develop new materials, medicines, and clean energy solutions.",
    categoryId: "science"
  },
  {
    id: "evolution",
    title: "Evolution & Natural Selection",
    description: "How life adapts and changes over time",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800",
    content: "Evolution explains how species change over generations through natural selection, genetic drift, and mutation. This fundamental concept unifies all of biology and helps us understand biodiversity.",
    categoryId: "science"
  },
  // Technology Topics
  {
    id: "ai-ml",
    title: "Artificial Intelligence",
    description: "Machines that learn and think",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
    content: "Artificial Intelligence (AI) enables machines to simulate human intelligence processes. Machine learning, a subset of AI, allows systems to learn from data and improve over time without explicit programming.",
    categoryId: "technology"
  },
  {
    id: "blockchain",
    title: "Blockchain Technology",
    description: "Decentralized digital ledger systems",
    imageUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800",
    content: "Blockchain is a distributed database technology that maintains a continuously growing list of records called blocks. It provides secure, transparent, and tamper-proof record-keeping.",
    categoryId: "technology"
  },
  {
    id: "cloud-computing",
    title: "Cloud Computing",
    description: "Computing resources over the internet",
    imageUrl: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800",
    content: "Cloud computing delivers computing services over the internet, including servers, storage, databases, and software. It enables scalable, flexible, and cost-effective IT solutions.",
    categoryId: "technology"
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Fundamentals",
    description: "Protecting digital systems and data",
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800",
    content: "Cybersecurity involves protecting systems, networks, and data from digital attacks. Key areas include network security, application security, and information protection.",
    categoryId: "technology"
  },
  // Space Topics
  {
    id: "black-holes",
    title: "Black Holes",
    description: "Cosmic objects with extreme gravity",
    imageUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800",
    videoUrl: "https://www.youtube.com/watch?v=blackholes",
    content: "Black holes are regions of spacetime where gravity is so strong that nothing, not even light, can escape. They form from the remnants of massive stars and play crucial roles in galaxy formation.",
    categoryId: "space"
  },
  {
    id: "mars-exploration",
    title: "Mars Exploration",
    description: "Humanity's journey to the Red Planet",
    imageUrl: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800",
    content: "Mars exploration represents humanity's next giant leap. With rovers like Perseverance and plans for human missions, we're closer than ever to becoming a multi-planetary species.",
    categoryId: "space"
  },
  {
    id: "exoplanets",
    title: "Exoplanets",
    description: "Worlds beyond our solar system",
    imageUrl: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=800",
    content: "Exoplanets are planets that orbit stars outside our solar system. Thousands have been discovered, including potentially habitable worlds that could support life.",
    categoryId: "space"
  },
  {
    id: "space-stations",
    title: "International Space Station",
    description: "Humanity's home in orbit",
    imageUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800",
    content: "The ISS is a modular space station in low Earth orbit. It serves as a microgravity research laboratory where crew members conduct experiments in biology, physics, and astronomy.",
    categoryId: "space"
  },
  // History Topics
  {
    id: "ancient-egypt",
    title: "Ancient Egypt",
    description: "Pyramids, pharaohs, and hieroglyphics",
    imageUrl: "https://images.unsplash.com/photo-1539650116574-75c0c6d0ff99?w=800",
    content: "Ancient Egyptian civilization flourished along the Nile River for over 3,000 years. Known for pyramids, mummies, and hieroglyphics, Egypt developed advanced mathematics, medicine, and architecture.",
    categoryId: "history"
  },
  {
    id: "renaissance",
    title: "The Renaissance",
    description: "A cultural rebirth in Europe",
    imageUrl: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?w=800",
    content: "The Renaissance was a period of cultural, artistic, and intellectual rebirth in Europe from the 14th to 17th century. It marked the transition from medieval to modern times.",
    categoryId: "history"
  },
  {
    id: "industrial-revolution",
    title: "Industrial Revolution",
    description: "The birth of modern industry",
    imageUrl: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800",
    content: "The Industrial Revolution transformed economies from agrarian to industrial. It began in Britain in the 18th century and spread globally, fundamentally changing how people lived and worked.",
    categoryId: "history"
  },
  {
    id: "world-wars",
    title: "World Wars Overview",
    description: "Global conflicts that shaped the modern world",
    imageUrl: "https://images.unsplash.com/photo-1594322436404-5a0526db4d13?w=800",
    content: "The two World Wars were defining events of the 20th century. They reshaped political boundaries, accelerated technological development, and led to the creation of international organizations.",
    categoryId: "history"
  },
  // Engineering Topics
  {
    id: "civil-engineering",
    title: "Civil Engineering",
    description: "Building infrastructure and cities",
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800",
    content: "Civil engineering involves designing, constructing, and maintaining infrastructure. From bridges to buildings, civil engineers shape the physical world we live in.",
    categoryId: "engineering"
  },
  {
    id: "robotics",
    title: "Robotics",
    description: "Designing intelligent machines",
    imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800",
    content: "Robotics combines mechanical engineering, electrical engineering, and computer science to create machines that can perform tasks autonomously or semi-autonomously.",
    categoryId: "engineering"
  },
  {
    id: "renewable-energy",
    title: "Renewable Energy Systems",
    description: "Sustainable power for the future",
    imageUrl: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800",
    content: "Renewable energy engineering focuses on developing sustainable power sources like solar, wind, and hydroelectric. These technologies are crucial for addressing climate change.",
    categoryId: "engineering"
  },
  {
    id: "aerospace",
    title: "Aerospace Engineering",
    description: "Designing aircraft and spacecraft",
    imageUrl: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=800",
    content: "Aerospace engineering deals with the development of aircraft and spacecraft. It combines aerodynamics, propulsion, and materials science to push the boundaries of flight.",
    categoryId: "engineering"
  }
];

export const getTopicsByCategory = (categoryId: string): Topic[] => {
  return topics.filter(topic => topic.categoryId === categoryId);
};

export const getTopicById = (id: string): Topic | undefined => {
  return topics.find(topic => topic.id === id);
};

export const getCategoryById = (id: string): Category | undefined => {
  return categories.find(category => category.id === id);
};
