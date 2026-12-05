/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION & CONTENT — ISHANT AGGARWAL
 * ============================================================================
 * Edit this file to update personal details, projects, photography (@picsbyishant),
 * coursework, skills, and contact information across the entire website.
 */

export type AccentTheme = 'terracotta' | 'cobalt' | 'emerald' | 'amber';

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
  collection: 'curated' | 'recent' | 'top';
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
    instaBio: "APS'24 · USAR AI-DS '29 · Travel, Architecture & Nature Frames",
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
      'Stage Anchor & Event Host',
      'C / C++ & DSA Problem Solver',
      'Unity 2D & Product Builder',
    ],
    headlinePrefix: 'Designing',
    headlineHighlight: 'thoughtful',
    headlineSuffix: 'AI, software & visuals.',
    bio: 'Second-year B.Tech AI & Data Science student at USAR, GGSIPU (CGPA: 9.68/10). Bridging analytical engineering in C/C++, DSA, and Unity with visual design and travel photography at @picsbyishant.',
    stats: [
      { value: '9.68/10', label: 'Current CGPA (B.Tech AI & DS)' },
      { value: '1,636', label: 'Followers on @picsbyishant' },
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
      id: 'dubai-dhow-cruise',
      title: 'Dubai Dhow Cruise — Skyline Reflections',
      location: 'Dhow Cruise, Dubai',
      date: 'Mar 22, 2026',
      caption:
        'Sailing through glittering waters with city lights dancing around on a calm Dubai night.',
      image: '/photography/dubai-dhow-cruise.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/DWLpCe4keOf/',
      likes: 143,
      comments: 3,
      collection: 'curated',
      tags: ['Dhow Cruise', 'Nightscape', 'Most Liked #2'],
    },
    {
      id: 'burj-khalifa',
      title: 'Burj Khalifa — Downtown Dubai',
      location: 'Downtown Dubai, UAE',
      date: 'Mar 5, 2026',
      caption:
        'Standing beneath the Burj Khalifa at golden twilight — where every corner feels larger than life.',
      image: '/photography/burj-khalifa.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/DVgO9cyEd9N/',
      likes: 255,
      comments: 16,
      collection: 'curated',
      tags: ['Burj Khalifa', 'Most Liked #1', 'Architecture'],
    },
    {
      id: 'dubai-desert',
      title: 'Dubai Desert Safari — Golden Dunes',
      location: 'Dubai Desert, UAE',
      date: 'Feb 4, 2026',
      caption:
        'Dunes, crisp horizon lines, and golden desert light — capturing the stillness of the UAE sands.',
      image: '/photography/dubai-desert.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/DUWNSpKkgQA/',
      likes: 69,
      comments: 7,
      collection: 'curated',
      tags: ['Desert Safari', 'Landscape', 'Travel'],
    },
    {
      id: 'mukteshwar-sunflower',
      title: 'Mukteshwar in Bloom — Sun & Petals',
      location: 'Mukteshwar, Uttarakhand',
      date: 'Jun 11, 2025',
      caption:
        'Mukteshwar in bloom — a golden sunflower catching soft mountain light above the valley.',
      image: '/photography/mukteshwar-sunflower.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/DKwep4cR3zY/',
      likes: 11,
      comments: 0,
      collection: 'curated',
      tags: ['Mukteshwar in Bloom', 'Flora', 'Hills'],
    },
    {
      id: 'dubai-mall',
      title: 'Burj Spire & Twilight Palms',
      location: 'Dubai Mall, UAE',
      date: 'Mar 5, 2026',
      caption:
        'Warm palm lights framing the Burj Khalifa against the deep evening dusk of Downtown Dubai.',
      image: '/photography/dubai-mall.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/DVgO9cyEd9N/',
      likes: 255,
      comments: 16,
      collection: 'top',
      tags: ['Most Liked #1', 'Burj Khalifa', 'Night'],
    },
    {
      id: 'museum-future',
      title: 'Museum of the Future',
      location: 'Dubai, UAE',
      date: 'Mar 17, 2026',
      caption:
        'Stepping into tomorrow — steel geometry and Arabic calligraphy set against a clear Dubai sky.',
      image: '/photography/museum-of-future.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/DV-4Jw1keoF/',
      likes: 133,
      comments: 8,
      collection: 'recent',
      tags: ['Architecture', 'Design', 'Dubai'],
    },
    {
      id: 'dubai-frame',
      title: 'Dubai Frame — Golden Views',
      location: 'Zabeel Park, Dubai',
      date: 'Mar 14, 2026',
      caption:
        'Standing between old Dubai and new Dubai at the iconic golden Dubai Frame.',
      image: '/photography/dubai-frame.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/DV3DEiGkZVd/',
      likes: 112,
      comments: 10,
      collection: 'recent',
      tags: ['Geometry', 'Skyline', 'Dubai'],
    },
    {
      id: 'mukteshwar-bloom',
      title: 'Mukteshwar in Bloom — Fuchsia',
      location: 'Omaya Vista, Mukteshwar',
      date: 'Jun 11, 2025',
      caption:
        'Vibrant hanging fuchsia blossoms framed in morning light during the Mukteshwar hills stay.',
      image: '/photography/mukteshwar-bloom.jpg',
      instagramUrl: 'https://www.instagram.com/picsbyishant/p/DKwep4cR3zY/',
      likes: 11,
      comments: 0,
      collection: 'recent',
      tags: ['Mukteshwar in Bloom', 'Macro', 'Nature'],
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
        primary: '#d9532f',
        secondary: '#2563eb',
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
        primary: '#059669',
        secondary: '#2563eb',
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
        primary: '#d97706',
        secondary: '#d9532f',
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
      label: '04 / ANCHORING & LEADERSHIP',
      title: 'Stage Anchoring, Leadership & Teamwork',
      description:
        'Stage anchor and host for flagship college events including Elysian 2.0, Afsana 2026, Mulaqaat 2026, Orientations of Clubs, and SIC Inauguration—paired with technical presentations.',
      metric: 'Stage Anchor · Host',
      tags: [
        'Elysian 2.0',
        'Afsana 2026',
        'Mulaqaat 2026',
        'Orientations of Clubs',
        'SIC Inauguration',
      ],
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
      id: 'anchoring',
      title: 'Stage Anchor & Event Host',
      organization: 'Elysian 2.0 · Afsana 2026 · Mulaqaat 2026 · SIC',
      period: '2025 — 2026',
      location: 'USAR, GGSIPU · New Delhi',
      summary:
        'Anchored and hosted flagship university cultural fests, club orientations, and inaugural ceremonies—keeping live stage flow energetic, clear, and engaging.',
      highlights: [
        'Stage anchor for flagship cultural & student events including Elysian 2.0 and Afsana 2026.',
        'Hosted Mulaqaat 2026 and Orientations of Clubs, guiding live segments and welcoming incoming student cohorts.',
        'Anchored the SIC Inauguration ceremony alongside faculty and student organizing committees.',
      ],
      tags: [
        'Elysian 2.0',
        'Afsana 2026',
        'Mulaqaat 2026',
        'Orientations of Clubs',
        'SIC Inauguration',
      ],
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
