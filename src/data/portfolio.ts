/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION & CONTENT — ISHANT AGGARWAL
 * ============================================================================
 * Edit this file to update personal details, projects, photography (@picsbyishant),
 * coursework, skills, and contact information across the entire website.
 */

export type AccentTheme = 'lime' | 'cyan' | 'violet' | 'ember';

export type ProjectCategory = 'Systems & Product' | 'Game Dev' | 'Algorithms & DSA';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  year: string;
  featured?: boolean;
  metrics: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  visualTheme: {
    primary: string;
    secondary: string;
    pattern: 'nodes' | 'waves' | 'grid' | 'terminal';
  };
  caseStudy: {
    problem: string;
    architecture: string;
    highlights: string[];
    impact: string;
    snippet: {
      filename: string;
      code: string;
    };
  };
}

export interface PhotoItem {
  id: string;
  title: string;
  location: string;
  date: string;
  caption: string;
  image: string;
  instagramUrl: string;
  likes: number;
  comments: number;
  collection: 'recent' | 'top';
  tags: string[];
}

export interface BackgroundItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface CapabilityItem {
  id: string;
  label: string;
  title: string;
  description: string;
  metric: string;
  tags: string[];
}

export const PORTFOLIO = {
  profile: {
    name: 'Ishant Aggarwal',
    initials: 'IA',
    handle: '@Ishant-Aggarwal',
    instaHandle: '@picsbyishant',
    instaUrl: 'https://www.instagram.com/picsbyishant/',
    instaFollowers: '1,636',
    instaBio: "APS'24 · USAR AI-DS '29 · Travel, Campus & Street Frames",
    location: 'New Delhi, India',
    availability: 'Open to Software & AI/DS Internships',
    email: 'ishantaqua123@gmail.com',
    phone: '+91 8882570634',
    languages: ['English', 'Hindi'],
    softSkills: [
      'Analytical Thinking',
      'Problem Solving',
      'Teamwork',
      'Leadership',
      'Communication',
      'Time Management',
      'Adaptability',
    ],
    roles: [
      'B.Tech AI & Data Science Student',
      'Visual Storyteller (@picsbyishant)',
      'C / C++ & DSA Problem Solver',
      'Unity 2D & Product Builder',
    ],
    headlinePrefix: 'Designing',
    headlineHighlight: 'thoughtful',
    headlineSuffix: 'AI, software & visuals.',
    bio: 'Second-year B.Tech AI & Data Science student at USAR, GGSIPU (CGPA: 9.68/10). Bridging analytical engineering in C/C++, DSA, and Unity with a creative eye for design and visual storytelling at @picsbyishant.',
    stats: [
      { value: '9.68/10', label: 'Current CGPA (B.Tech AI & DS)' },
      { value: '1,636', label: 'Community on @picsbyishant' },
      { value: 'C / C++', label: 'DSA, Unity & AI Fundamentals' },
    ],
    socials: [
      {
        label: 'Instagram (Photography)',
        url: 'https://www.instagram.com/picsbyishant/',
        handle: '@picsbyishant',
      },
      {
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/ishant-aggarwal-78b7b428a/',
        handle: 'linkedin.com/in/ishant-aggarwal-78b7b428a',
      },
      {
        label: 'GitHub',
        url: 'https://github.com/Ishant-Aggarwal',
        handle: 'github.com/Ishant-Aggarwal',
      },
    ],
  },

  techStack: {
    rowOne: [
      'C',
      'C++',
      'Python (Basic)',
      'SQL (Basic)',
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Basic Machine Learning',
    ],
    rowTwo: [
      'Unity 2D',
      'Git (Basic)',
      'Canva',
      'Visual Storytelling',
      'AI Fundamentals',
      'Mathematics for AI',
      'Probability & Statistics',
      'Microsoft Excel / PowerPoint',
    ],
  },

  photography: [
    {
      id: 'triund-trek',
      title: 'Triund Trek — Chasing Clouds',
      location: 'Himachal Pradesh',
      date: 'Jul 15, 2026',
      caption: 'One step at a time, chasing clouds and mountain views. The Triund trek begins.',
      image: '/photography/triund-trek.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/Daz5ouKEbKa/',
      likes: 303,
      comments: 5,
      collection: 'top',
      tags: ['Most Liked #1', 'Mountains', 'Travel'],
    },
    {
      id: 'dubai-mall',
      title: 'Burj & Downtown Skyline',
      location: 'Dubai Mall, UAE',
      date: 'Mar 5, 2026',
      caption: 'Lost in the lights and skyline of Downtown Dubai — where every corner feels larger than life.',
      image: '/photography/dubai-mall.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/DVgO9cyEd9N/',
      likes: 255,
      comments: 16,
      collection: 'top',
      tags: ['Most Liked #2', 'Nightscape', 'Architecture'],
    },
    {
      id: 'mihima-diwali',
      title: 'Mihima 2026 — Diwali Night',
      location: 'USAR, GGSIPU',
      date: 'Nov 8, 2026',
      caption: 'A little sparkle, laughter, and festive memories from Mihima 2026 Diwali celebrations.',
      image: '/photography/mihima-diwali-2026.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/DfesmuuH5QL/',
      likes: 99,
      comments: 10,
      collection: 'recent',
      tags: ['Latest Post', 'Campus', 'Festive'],
    },
    {
      id: 'garba-26',
      title: "Garba '26 — Rhythm & Lights",
      location: 'New Delhi',
      date: 'Oct 27, 2026',
      caption: 'One night, a thousand colours, and memories for a lifetime at Garba ’26.',
      image: '/photography/garba-night-2026.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/De_-rE5Hx7T/',
      likes: 129,
      comments: 25,
      collection: 'recent',
      tags: ['Most Discussed', 'Recent', 'Culture'],
    },
    {
      id: 'dhow-cruise',
      title: 'Dhow Cruise — Glittering Waters',
      location: 'Dubai Marina, UAE',
      date: 'Mar 22, 2026',
      caption: 'Sailing through glittering waters with city lights dancing around on a calm Dubai night.',
      image: '/photography/dubai-dhow-cruise.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/DWLpCe4keOf/',
      likes: 143,
      comments: 3,
      collection: 'top',
      tags: ['Most Liked #3', 'Night', 'Travel'],
    },
    {
      id: 'naddi-dharamshala',
      title: 'Naddi — Where Mountains Meet Sky',
      location: 'Dharamshala, Himachal',
      date: 'Jul 5, 2026',
      caption: 'Day 1: Naddi, Dharamshala. Found peace where the mountains meet the sky.',
      image: '/photography/naddi-dharamshala.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/DaZ93BuEVyt/',
      likes: 136,
      comments: 8,
      collection: 'recent',
      tags: ['Recent', 'Landscape', 'Himachal'],
    },
    {
      id: 'museum-future',
      title: 'Museum of the Future',
      location: 'Dubai, UAE',
      date: 'Mar 17, 2026',
      caption: 'Stepping into tomorrow before the world catches up — architecture, innovation, and calligraphy.',
      image: '/photography/museum-of-future.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/DV-4Jw1keoF/',
      likes: 133,
      comments: 8,
      collection: 'top',
      tags: ['Architecture', 'Design', 'Dubai'],
    },
    {
      id: 'dubai-frame',
      title: 'Dubai Frame — Golden Views',
      location: 'Zabeel Park, Dubai',
      date: 'Mar 14, 2026',
      caption: 'Standing between old Dubai and new Dubai at the iconic Dubai Frame.',
      image: '/photography/dubai-frame.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/DV3DEiGkZVd/',
      likes: 112,
      comments: 10,
      collection: 'recent',
      tags: ['Golden Hour', 'Geometry', 'Dubai'],
    },
  ] satisfies PhotoItem[],

  projects: [
    {
      id: 'yatrasymna',
      title: 'YatraSymna — Vehicle Management & Tracking',
      tagline:
        'Prototype public transport vehicle management and tracking platform focused on fleet visibility and commuter experience.',
      category: 'Systems & Product',
      year: 'Prototype',
      featured: true,
      metrics: 'Fleet Tracking · Commuter UX',
      stack: ['System Design', 'Workflow Planning', 'Interface Design', 'Team Collaboration'],
      repoUrl: 'https://github.com/Ishant-Aggarwal',
      visualTheme: {
        primary: '#a3e635',
        secondary: '#22d3ee',
        pattern: 'nodes',
      },
      caseStudy: {
        problem:
          'Public transport operations and daily commuters often lack a centralized, intuitive view of live vehicle locations, route progress, and fleet availability.',
        architecture:
          'Collaborated with a project team to design the end-to-end concept, operational workflow, and unified dashboard interface bridging fleet operators and passengers.',
        highlights: [
          'Designed a prototype public transport vehicle management and tracking application.',
          'Planned core features including real-time vehicle tracking, route monitoring, fleet management, and commuter information.',
          'Focused on improving operational efficiency and passenger experience through a centralized platform.',
          'Collaborated with a team to develop the project concept, workflow, and interface.',
        ],
        impact:
          'Produced a cohesive product workflow and interface blueprint connecting fleet telemetry with commuter-facing transit updates.',
        snippet: {
          filename: 'route-tracker.ts',
          code: `interface VehicleTelemetry {
  vehicleId: string;
  routeCode: string;
  nextStop: string;
  etaMinutes: number;
  status: 'on-route' | 'delayed' | 'idle';
}

export function getActiveFleetSummary(fleet: VehicleTelemetry[]) {
  return fleet.filter((unit) => unit.status !== 'idle');
}`,
        },
      },
    },
    {
      id: 'infinite-runner',
      title: 'Infinite Runner Game (Unity)',
      tagline:
        '2D infinite runner inspired by quantum wave-particle duality with dynamic state-switching gameplay mechanics.',
      category: 'Game Dev',
      year: 'Unity 2D',
      featured: true,
      metrics: 'Wave-Particle Mechanics · 2D',
      stack: ['Unity', '2D Physics', 'State Switching', 'Game Balancing', 'Visual Assets'],
      repoUrl: 'https://github.com/Ishant-Aggarwal',
      visualTheme: {
        primary: '#22d3ee',
        secondary: '#a78bfa',
        pattern: 'waves',
      },
      caseStudy: {
        problem:
          'Standard 2D infinite runners rely on repetitive single-mode dodging, limiting mechanical depth and player expression.',
        architecture:
          'Built a 2D Unity runner where the player dynamically toggles between wave and particle states to interact differently with obstacles and terrain.',
        highlights: [
          'Developed a 2D infinite runner inspired by wave-particle duality.',
          'Designed core gameplay mechanics involving real-time switching between wave and particle states.',
          'Implemented obstacle generation systems, difficulty balancing, and custom visual assets.',
        ],
        impact:
          'Blended a physics-inspired concept into fast, responsive 2D arcade gameplay with balanced obstacle pacing.',
        snippet: {
          filename: 'QuantumStateController.cs',
          code: `public enum QuantumState { Particle, Wave }

public void ToggleQuantumState() {
  currentState = currentState == QuantumState.Particle
    ? QuantumState.Wave
    : QuantumState.Particle;
  ApplyStatePhysics(currentState);
}`,
        },
      },
    },
    {
      id: 'dsa-cpp',
      title: 'Algorithm & Data Structure Implementations',
      tagline:
        'From-scratch C and C++ implementations of searching, sorting, trees, hashing, and graph algorithms with complexity analysis.',
      category: 'Algorithms & DSA',
      year: 'C / C++',
      featured: true,
      metrics: 'Time & Space Complexity Analyzed',
      stack: ['C', 'C++', 'Trees & Graphs', 'Hashing', 'Sorting & Searching'],
      repoUrl: 'https://github.com/Ishant-Aggarwal',
      visualTheme: {
        primary: '#a78bfa',
        secondary: '#a3e635',
        pattern: 'terminal',
      },
      caseStudy: {
        problem:
          'Developing strong systems intuition requires implementing core data structures and algorithms directly in C/C++ and measuring their asymptotic behavior.',
        architecture:
          'Structured clean C/C++ modules covering searching, sorting, binary/balanced trees, hash tables, and graph traversal algorithms.',
        highlights: [
          'Implemented searching, sorting, trees, hashing, and graph algorithms using C and C++.',
          'Analyzed algorithmic time and space complexities across best, average, and worst-case scenarios.',
          'Applied structured problem-solving patterns to programming and coursework challenges.',
        ],
        impact:
          'Strengthened core computer science foundations in memory-aware C/C++ implementation and asymptotic analysis.',
        snippet: {
          filename: 'graph_bfs.cpp',
          code: `void bfs(int start, const vector<vector<int>>& adj, vector<bool>& visited) {
  queue<int> q;
  visited[start] = true;
  q.push(start);
  while (!q.empty()) {
    int node = q.front(); q.pop();
    for (int next : adj[node]) {
      if (!visited[next]) { visited[next] = true; q.push(next); }
    }
  }
}`,
        },
      },
    },
  ] satisfies ProjectItem[],

  capabilities: [
    {
      id: 'dsa',
      label: '01 / LANGUAGES & DSA',
      title: 'C, C++ & Algorithmic Problem Solving',
      description:
        'Implementing searching, sorting, trees, hashing, and graph algorithms from scratch with clear time and space complexity analysis.',
      metric: 'C · C++ · Python',
      tags: ['C', 'C++', 'Data Structures', 'Algorithms', 'OOP'],
    },
    {
      id: 'ai',
      label: '02 / AI & DATA SCIENCE',
      title: 'AI Fundamentals & Math Foundations',
      description:
        'Building strong theoretical and practical foundations across Artificial Intelligence, Basic Machine Learning, DBMS, and Probability & Statistics.',
      metric: '9.68 / 10 CGPA',
      tags: ['AI Fundamentals', 'Basic ML', 'SQL / DBMS', 'Math for AI', 'Statistics'],
    },
    {
      id: 'unity',
      label: '03 / DESIGN & PROTOTYPING',
      title: 'Unity 2D, Visuals & Product UX',
      description:
        'Combining gameplay systems, Canva visual craft, and photography composition with product interface prototyping like YatraSymna.',
      metric: 'Unity · Design',
      tags: ['Unity', 'Interface Design', 'Canva', 'Photography', 'Git'],
    },
    {
      id: 'teamwork',
      label: '04 / LEADERSHIP & SOFT SKILLS',
      title: 'Teamwork, Leadership & Communication',
      description:
        'Experienced in collaborating across multidisciplinary student teams, delivering technical presentations, and volunteering at university events.',
      metric: 'English · Hindi',
      tags: ['Analytical Thinking', 'Leadership', 'Communication', 'Time Management'],
    },
  ] satisfies CapabilityItem[],

  background: [
    {
      id: 'edu',
      title: 'B.Tech — Artificial Intelligence & Data Science',
      organization: 'University School of Automation and Robotics (USAR), GGSIPU',
      period: '2025 — Present',
      location: 'New Delhi, India',
      summary:
        'Second-year undergraduate maintaining a 9.68/10 CGPA while combining core computer science fundamentals with AI, data science, and practical software projects.',
      highlights: [
        'Academic standing: 9.68 / 10 CGPA across core engineering and AI coursework.',
        'Relevant coursework: Data Structures & Algorithms, Computer Organization & Architecture, Artificial Intelligence Fundamentals, Database Management Systems.',
        'Additional coursework: Object-Oriented Programming, Mathematics for AI, Probability & Statistics.',
      ],
      tags: ['CGPA: 9.68/10', 'DSA', 'COA', 'AI Fundamentals', 'DBMS', 'OOP'],
    },
    {
      id: 'leadership',
      title: 'Leadership & Campus Activities',
      organization: 'USAR, GGSIPU Student Teams',
      period: '2025 — Present',
      location: 'New Delhi, India',
      summary:
        'Active contributor to university operations, collaborative engineering builds, and technical presentations.',
      highlights: [
        'Volunteered during the university registration process, supporting incoming students and coordination.',
        'Actively contributed to academic team projects and delivered technical presentations.',
        'Experienced in collaborating with multidisciplinary student teams under project deadlines.',
      ],
      tags: ['University Volunteering', 'Team Projects', 'Technical Presentations'],
    },
    {
      id: 'skills-lang',
      title: 'Soft Skills, Tools & Languages',
      organization: 'Core Competencies & Communication',
      period: 'Profile',
      location: 'English · Hindi',
      summary:
        'Well-rounded technical and creative toolkit paired with structured analytical thinking and bilingual communication.',
      highlights: [
        'Soft Skills: Analytical Thinking, Problem Solving, Teamwork, Leadership, Communication, Time Management, Adaptability.',
        'Tools & Technologies: Unity, Git (Basic), Microsoft Excel, Microsoft PowerPoint, Microsoft Word, Canva.',
        'Languages: Fluent in English and Hindi.',
      ],
      tags: ['English', 'Hindi', 'Unity', 'Git', 'Excel / PowerPoint', 'Canva'],
    },
  ] satisfies BackgroundItem[],
};
