// find.io Realistic Sample Data

export const PLATFORM_STATS = {
  courses: '120+',
  internships: '450+',
  codingProblems: '850+',
  interviewQuestions: '1,200+',
  gatePyqs: '2,500+',
  studentsHired: '15,000+',
};

export const INITIAL_USER = {
  id: 'usr_1001',
  name: 'Alex Rivera',
  email: 'alex.rivera@student.edu',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  role: 'Student & Developer',
  education: 'B.Tech in Computer Science and Engineering',
  college: 'National Institute of Technology',
  branch: 'Computer Science',
  graduationYear: '2026',
  skills: ['React', 'Node.js', 'Python', 'Tailwind CSS', 'FastAPI', 'DSA', 'SQL', 'Git', 'Docker'],
  bio: 'Passionate full-stack developer & open-source enthusiast preparing for SDE roles and GATE CS 2026.',
  experience: [
    {
      id: 'exp_1',
      role: 'Frontend Development Intern',
      company: 'TechFlow Solutions',
      duration: 'May 2025 - Aug 2025',
      description: 'Built responsive UI components using React, Tailwind, and Redux Toolkit. Improved page load speed by 35%.',
    },
  ],
  projects: [
    {
      id: 'proj_1',
      title: 'DevMatch - Developer Networking Platform',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      link: 'https://github.com/alexrivera/devmatch',
      description: 'Real-time platform connecting developers for hackathons with chat and skill-matching algorithms.',
    },
    {
      id: 'proj_2',
      title: 'AlgoVisualizer - Interactive Data Structure Visualizer',
      tech: ['JavaScript', 'Canvas API', 'Framer Motion'],
      link: 'https://github.com/alexrivera/algovis',
      description: 'Visualizer for sorting algorithms and graph traversals used by 5,000+ students.',
    },
  ],
  certifications: [
    {
      id: 'cert_1',
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: 'Jan 2025',
      credentialId: 'AWS-8921-X92',
    },
  ],
  socials: {
    github: 'https://github.com/alexrivera',
    linkedin: 'https://linkedin.com/in/alexrivera',
    portfolio: 'https://alexrivera.dev',
  },
  codingProfile: {
    solvedCount: 142,
    easySolved: 75,
    mediumSolved: 55,
    hardSolved: 12,
    streakDays: 14,
    accuracyRate: 88,
    globalRank: 'Top 5%',
  },
  atsScore: 84,
};

export const COURSES = [
  {
    id: 'crs_1',
    title: 'Full-Stack Web Development with React & Node.js',
    instructor: 'Dr. Sarah Jenkins',
    category: 'Web Development',
    difficulty: 'Intermediate',
    duration: '24 Hours',
    rating: 4.9,
    students: 12450,
    isFree: true,
    certificate: true,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600',
    description: 'Master modern full-stack development. Build scalable web applications using React, Tailwind CSS, Express, and MongoDB.',
    curriculum: [
      { id: 'm1', title: 'Module 1: Modern JavaScript & ES6+', lessons: ['ES6 Features & Async/Await', 'DOM Manipulation & Events', 'Fetch API & Promises'] },
      { id: 'm2', title: 'Module 2: React Core Concepts', lessons: ['Components & JSX', 'State & Hooks', 'React Router v6 Architecture'] },
      { id: 'm3', title: 'Module 3: Node.js & REST APIs', lessons: ['Express Framework Setup', 'JWT Authentication', 'MongoDB & Mongoose Schemas'] },
    ],
    quiz: [
      { id: 'q1', question: 'What is the primary benefit of the Virtual DOM in React?', options: ['Direct hardware acceleration', 'Minimizing browser layout recalculations and DOM updates', 'Eliminating CSS compilation', 'Bypassing HTTP requests'], correct: 1 },
      { id: 'q2', question: 'Which HTTP method should be idempotent?', options: ['POST', 'GET', 'PATCH', 'CONNECT'], correct: 1 },
    ],
  },
  {
    id: 'crs_2',
    title: 'Complete Data Structures & Algorithms Mastery',
    instructor: 'Prof. Rajesh Kumar',
    category: 'DSA',
    difficulty: 'Advanced',
    duration: '40 Hours',
    rating: 4.95,
    students: 28900,
    isFree: true,
    certificate: true,
    image: 'https://images.unsplash.com/photo-1516116211223-48a989688656?auto=format&fit=crop&q=80&w=600',
    description: 'In-depth coverage of Arrays, Graphs, Dynamic Programming, Trees, and System Design patterns for FAANG interviews.',
    curriculum: [
      { id: 'm1', title: 'Module 1: Time & Space Complexity Analysis', lessons: ['Big-O Notation Deep Dive', 'Recurrence Relations & Master Theorem'] },
      { id: 'm2', title: 'Module 2: Advanced Graph Algorithms', lessons: ['Dijkstra & A* Search', 'Tarjan SCC & Topological Sort'] },
    ],
    quiz: [
      { id: 'q1', question: 'What is the time complexity of quicksort in the worst case?', options: ['O(N log N)', 'O(N^2)', 'O(N)', 'O(log N)'], correct: 1 },
    ],
  },
  {
    id: 'crs_3',
    title: 'AI & Generative AI Engineering with Python',
    instructor: 'Elena Rostova',
    category: 'AI & Machine Learning',
    difficulty: 'Intermediate',
    duration: '32 Hours',
    rating: 4.88,
    students: 9800,
    isFree: true,
    certificate: true,
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=600',
    description: 'Build LLM applications using PyTorch, LangChain, HuggingFace, RAG pipelines, and OpenAI API integrations.',
    curriculum: [
      { id: 'm1', title: 'Module 1: Fundamentals of Machine Learning', lessons: ['Supervised Learning Algorithms', 'Neural Networks with PyTorch'] },
      { id: 'm2', title: 'Module 2: Large Language Models & Prompt Engineering', lessons: ['Transformer Architecture', 'RAG Engine & Vector DBs'] },
    ],
    quiz: [
      { id: 'q1', question: 'What component of Transformer architecture allows attention across sequence tokens?', options: ['Convolutional Filter', 'Self-Attention Mechanism', 'Recurrent Gated Unit', 'Batch Normalization'], correct: 1 },
    ],
  },
  {
    id: 'crs_4',
    title: 'DevOps & Cloud Native Engineering (AWS + Docker + K8s)',
    instructor: 'Marcus Vance',
    category: 'DevOps',
    difficulty: 'Advanced',
    duration: '30 Hours',
    rating: 4.85,
    students: 6700,
    isFree: false,
    certificate: true,
    image: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&q=80&w=600',
    description: 'Learn CI/CD pipelines, Docker containerization, Kubernetes orchestrations, Terraform IaC, and Cloud Infrastructure on AWS.',
    curriculum: [
      { id: 'm1', title: 'Module 1: Docker Essentials', lessons: ['Containers vs VMs', 'Dockerfile Best Practices', 'Docker Compose Multi-Container Setup'] },
    ],
    quiz: [
      { id: 'q1', question: 'Which command scales a Kubernetes deployment?', options: ['kubectl scale deployment', 'docker scale', 'kube run scale', 'helm scale'], correct: 0 },
    ],
  },
  {
    id: 'crs_5',
    title: 'FastAPI & Microservices Architecture in Python',
    instructor: 'David Miller',
    category: 'Backend Development',
    difficulty: 'Intermediate',
    duration: '18 Hours',
    rating: 4.91,
    students: 11200,
    isFree: true,
    certificate: true,
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=600',
    description: 'Build hyper-fast asynchronous APIs with Python, Pydantic, SQLAlchemy, Celery, and Redis caching.',
    curriculum: [
      { id: 'm1', title: 'Module 1: Async Python & Pydantic Validation', lessons: ['Event Loop & Async/Await', 'Data Validation with Pydantic v2'] },
    ],
    quiz: [
      { id: 'q1', question: 'What library powers validation in FastAPI?', options: ['Django ORM', 'Pydantic', 'Marshmallow', 'Cerberus'], correct: 1 },
    ],
  },
  {
    id: 'crs_6',
    title: 'GATE Computer Science & IT Complete Foundation',
    instructor: 'Dr. A. P. Thorne',
    category: 'Programming',
    difficulty: 'Intermediate',
    duration: '50 Hours',
    rating: 4.97,
    students: 34100,
    isFree: true,
    certificate: true,
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=600',
    description: 'Structured preparation for GATE CS: Theory of Computation, Compiler Design, OS, DBMS, Algorithms, and Digital Logic.',
    curriculum: [
      { id: 'm1', title: 'Module 1: Operating Systems Core', lessons: ['Process Synchronization & Semaphores', 'Virtual Memory & Page Replacement'] },
    ],
    quiz: [
      { id: 'q1', question: 'Which condition is NOT necessary for deadlock?', options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption Allowed', 'Circular Wait'], correct: 2 },
    ],
  },
  {
    id: 'crs_7',
    title: 'Cybersecurity & Ethical Hacking Essentials',
    instructor: 'Samantha Ray',
    category: 'Cybersecurity',
    difficulty: 'Beginner',
    duration: '22 Hours',
    rating: 4.82,
    students: 8400,
    isFree: true,
    certificate: true,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600',
    description: 'Learn penetration testing, OWASP Top 10 vulnerabilities, network scanning, cryptography, and defense strategies.',
    curriculum: [
      { id: 'm1', title: 'Module 1: Network & Web Hacking', lessons: ['Wireshark Packet Analysis', 'SQL Injection & XSS Mitigations'] },
    ],
    quiz: [
      { id: 'q1', question: 'What attack involves inserting malicious script into trusted websites?', options: ['CSRF', 'XSS', 'Buffer Overflow', 'Man-in-the-Middle'], correct: 1 },
    ],
  },
  {
    id: 'crs_8',
    title: 'Database Engineering: PostgreSQL, Redis & MongoDB',
    instructor: 'Vikram Mehta',
    category: 'Databases',
    difficulty: 'Intermediate',
    duration: '20 Hours',
    rating: 4.89,
    students: 7900,
    isFree: true,
    certificate: true,
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&q=80&w=600',
    description: 'Deep dive into SQL indexing, query optimization, NoSQL document modeling, ACID transactions, and Redis caching.',
    curriculum: [
      { id: 'm1', title: 'Module 1: Relational Database Internals', lessons: ['B-Tree Indexing Deep Dive', 'ACID Isolations & Lockings'] },
    ],
    quiz: [
      { id: 'q1', question: 'Which isolation level prevents phantom reads in SQL standard?', options: ['Read Uncommitted', 'Read Committed', 'Repeatable Read', 'Serializable'], correct: 3 },
    ],
  },
];

export const INTERNSHIPS = [
  {
    id: 'int_1',
    company: 'Stripe India',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=120',
    role: 'Software Development Engineer Intern',
    location: 'Bengaluru, KA',
    isRemote: true,
    stipend: '₹85,000 / month',
    duration: '6 Months',
    skills: ['React', 'Node.js', 'TypeScript', 'SQL'],
    deadline: '2026-09-30',
    type: 'Full-time Intern',
    description: 'Work alongside core engineering teams building international payment infrastructure and web SDKs.',
    status: 'Saved',
  },
  {
    id: 'int_2',
    company: 'Microsoft',
    logo: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&q=80&w=120',
    role: 'Data Science & AI Intern',
    location: 'Hyderabad, TS',
    isRemote: false,
    stipend: '₹95,000 / month',
    duration: '3 Months',
    skills: ['Python', 'PyTorch', 'Machine Learning', 'Azure'],
    deadline: '2026-09-15',
    type: 'Summer Intern',
    description: 'Join the Azure AI research team to optimize transformer models and LLM inference pipelines.',
    status: 'Applied',
  },
  {
    id: 'int_3',
    company: 'Razorpay',
    logo: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=120',
    role: 'Backend Engineering Intern (FastAPI / Go)',
    location: 'Bengaluru, KA',
    isRemote: true,
    stipend: '₹60,000 / month',
    duration: '6 Months',
    skills: ['FastAPI', 'Go', 'PostgreSQL', 'Redis'],
    deadline: '2026-09-20',
    type: 'Part-time / Full-time',
    description: 'Build high-throughput microservices handling millions of financial transactions per day.',
    status: 'Shortlisted',
  },
  {
    id: 'int_4',
    company: 'Postman',
    logo: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=120',
    role: 'Frontend Engineering Intern',
    location: 'Bengaluru, KA',
    isRemote: true,
    stipend: '₹70,000 / month',
    duration: '6 Months',
    skills: ['React', 'Electron', 'Canvas API', 'Tailwind'],
    deadline: '2026-10-10',
    type: 'Full-time Intern',
    description: 'Craft rich UI components and desktop app tools for over 25 million API developers worldwide.',
    status: 'Interview',
  },
  {
    id: 'int_5',
    company: 'Atlassian',
    logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&q=80&w=120',
    role: 'Cloud Security & DevOps Intern',
    location: 'Bengaluru, KA',
    isRemote: true,
    stipend: '₹80,000 / month',
    duration: '6 Months',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Python'],
    deadline: '2026-09-28',
    type: 'Full-time Intern',
    description: 'Help automate cloud infrastructure security scans and CI/CD pipelines across Jira and Confluence.',
    status: 'Saved',
  },
  {
    id: 'int_6',
    company: 'Zomato Tech',
    logo: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=120',
    role: 'Mobile App Developer Intern (React Native / Flutter)',
    location: 'Gurugram, HR',
    isRemote: false,
    stipend: '₹50,000 / month',
    duration: '4 Months',
    skills: ['React Native', 'TypeScript', 'Redux', 'REST API'],
    deadline: '2026-09-18',
    type: 'Full-time Intern',
    description: 'Enhance real-time tracking, UI micro-interactions, and checkout speed for millions of food orders.',
    status: 'Selected',
  },
];

export const FREE_APIS = [
  {
    id: 'api_1',
    name: 'Google Gemini Pro AI API',
    provider: 'Google AI Studio',
    category: 'LLM',
    freeTier: '60 requests / min free',
    rateLimits: '60 RPM',
    authType: 'API Key',
    docsUrl: 'https://ai.google.dev/docs',
    websiteUrl: 'https://aistudio.google.com',
    endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent',
    bestFor: 'Text generation, coding help, document analysis',
    bookmarked: true,
  },
  {
    id: 'api_2',
    name: 'OpenWeatherMap API',
    provider: 'OpenWeather',
    category: 'Weather',
    freeTier: '1,000 calls / day',
    rateLimits: '60 calls/min',
    authType: 'API Key',
    docsUrl: 'https://openweathermap.org/api',
    websiteUrl: 'https://openweathermap.org',
    endpoint: 'https://api.openweathermap.org/data/2.5/weather',
    bestFor: 'Current weather, forecasts, weather alerts',
    bookmarked: false,
  },
  {
    id: 'api_3',
    name: 'CoinGecko Crypto API',
    provider: 'CoinGecko',
    category: 'Finance',
    freeTier: '30 calls / min',
    rateLimits: '30 RPM',
    authType: 'No Key / Optional',
    docsUrl: 'https://www.coingecko.com/en/api/documentation',
    websiteUrl: 'https://coingecko.com',
    endpoint: 'https://api.coingecko.com/api/v3/coins/markets',
    bestFor: 'Live cryptocurrency prices, market caps, historical data',
    bookmarked: true,
  },
  {
    id: 'api_4',
    name: 'Hugging Face Inference API',
    provider: 'Hugging Face',
    category: 'AI',
    freeTier: '30,000 input chars / month',
    rateLimits: '10 RPM',
    authType: 'Bearer Token',
    docsUrl: 'https://huggingface.co/docs/api-inference',
    websiteUrl: 'https://huggingface.co',
    endpoint: 'https://api-inference.huggingface.co/models/',
    bestFor: 'Open-source models for NLP, vision, and speech tasks',
    bookmarked: false,
  },
  {
    id: 'api_5',
    name: 'REST Countries API',
    provider: 'Open Data Project',
    category: 'Open Data',
    freeTier: 'Unlimited free',
    rateLimits: 'None',
    authType: 'No Auth',
    docsUrl: 'https://restcountries.com/',
    websiteUrl: 'https://restcountries.com',
    endpoint: 'https://restcountries.com/v3.1/all',
    bestFor: 'Country data, currencies, capitals, flags, population',
    bookmarked: true,
  },
  {
    id: 'api_6',
    name: 'JSONPlaceholder Fake API',
    provider: 'Typicode',
    category: 'Developer Tools',
    freeTier: 'Unlimited free',
    rateLimits: 'None',
    authType: 'No Auth',
    docsUrl: 'https://jsonplaceholder.typicode.com/',
    websiteUrl: 'https://jsonplaceholder.typicode.com',
    endpoint: 'https://jsonplaceholder.typicode.com/posts',
    bestFor: 'Mocking frontend prototyping, testing HTTP clients',
    bookmarked: false,
  },
];

export const CODING_PROBLEMS = [
  {
    id: 'prob_1',
    title: 'Two Sum',
    difficulty: 'Easy',
    category: 'Arrays',
    solved: true,
    acceptance: '52.4%',
    statement: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have exactly one solution, and you may not use the same element twice.`,
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]', explanation: 'nums[1] + nums[2] == 6.' }
    ],
    starterCode: {
      python: `def twoSum(nums: list[int], target: int) -> list[int]:
    # Write your solution here
    seen = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in seen:
            return [seen[diff], i]
        seen[num] = i
    return []`,
      javascript: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (map.has(diff)) {
      return [map.get(diff), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> mp;
        for (int i = 0; i < nums.size(); i++) {
            int diff = target - nums[i];
            if (mp.count(diff)) return {mp[diff], i};
            mp[nums[i]] = i;
        }
        return {};
    }
};`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int diff = target - nums[i];
            if (map.containsKey(diff)) {
                return new int[] { map.get(diff), i };
            }
            map.put(nums[i], i);
        }
        return new int[]{};
    }
}`,
    },
    testCases: [
      { input: '[2,7,11,15], 9', expected: '[0,1]' },
      { input: '[3,2,4], 6', expected: '[1,2]' },
      { input: '[3,3], 6', expected: '[0,1]' },
    ]
  },
  {
    id: 'prob_2',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    category: 'Strings',
    solved: true,
    acceptance: '34.8%',
    statement: `Given a string \`s\`, find the length of the longest substring without repeating characters.`,
    examples: [
      { input: 's = "abcabcbb"', output: '3', explanation: 'The answer is "abc", with the length of 3.' },
    ],
    starterCode: {
      python: `def lengthOfLongestSubstring(s: str) -> int:
    char_map = {}
    left = 0
    max_len = 0
    for right, char in enumerate(s):
        if char in char_map and char_map[char] >= left:
            left = char_map[char] + 1
        char_map[char] = right
        max_len = max(max_len, right - left + 1)
    return max_len`,
      javascript: `function lengthOfLongestSubstring(s) {
  let map = {};
  let left = 0, maxLen = 0;
  for (let right = 0; right < s.length; right++) {
    if (map[s[right]] !== undefined && map[s[right]] >= left) {
      left = map[s[right]] + 1;
    }
    map[s[right]] = right;
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}`
    },
    testCases: [
      { input: '"abcabcbb"', expected: '3' },
      { input: '"bbbbb"', expected: '1' },
      { input: '"pwwkew"', expected: '3' },
    ]
  },
  {
    id: 'prob_3',
    title: 'Trapping Rain Water',
    difficulty: 'Hard',
    category: 'Two Pointers',
    solved: false,
    acceptance: '61.2%',
    statement: `Given \`n\` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.`,
    examples: [
      { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6' }
    ],
    starterCode: {
      python: `def trap(height: list[int]) -> int:
    if not height: return 0
    left, right = 0, len(height) - 1
    left_max, right_max = height[left], height[right]
    water = 0
    while left < right:
        if left_max < right_max:
            left += 1
            left_max = max(left_max, height[left])
            water += left_max - height[left]
        else:
            right -= 1
            right_max = max(right_max, height[right])
            water += right_max - height[right]
    return water`,
      javascript: `function trap(height) {
  let left = 0, right = height.length - 1;
  let leftMax = 0, rightMax = 0, water = 0;
  while (left < right) {
    if (height[left] < height[right]) {
      if (height[left] >= leftMax) leftMax = height[left];
      else water += leftMax - height[left];
      left++;
    } else {
      if (height[right] >= rightMax) rightMax = height[right];
      else water += rightMax - height[right];
      right--;
    }
  }
  return water;
}`
    },
    testCases: [
      { input: '[0,1,0,2,1,0,1,3,2,1,2,1]', expected: '6' },
      { input: '[4,2,0,3,2,5]', expected: '9' }
    ]
  },
  {
    id: 'prob_4',
    title: 'Reverse Linked List',
    difficulty: 'Easy',
    category: 'Linked Lists',
    solved: true,
    acceptance: '75.1%',
    statement: `Given the head of a singly linked list, reverse the list, and return the reversed list.`,
    examples: [
      { input: 'head = [1,2,3,4,5]', output: '[5,4,3,2,1]' }
    ],
    starterCode: {
      python: `def reverseList(head):
    prev = None
    curr = head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
      javascript: `function reverseList(head) {
  let prev = null;
  let curr = head;
  while (curr !== null) {
    let nextTemp = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nextTemp;
  }
  return prev;
}`
    },
    testCases: [
      { input: '[1,2,3,4,5]', expected: '[5,4,3,2,1]' }
    ]
  },
  {
    id: 'prob_5',
    title: 'Coin Change (Dynamic Programming)',
    difficulty: 'Medium',
    category: 'DP',
    solved: false,
    acceptance: '43.2%',
    statement: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\`. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.`,
    examples: [
      { input: 'coins = [1,2,5], amount = 11', output: '3', explanation: '11 = 5 + 5 + 1' }
    ],
    starterCode: {
      python: `def coinChange(coins: list[int], amount: int) -> int:
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for coin in coins:
        for i in range(coin, amount + 1):
            dp[i] = min(dp[i], dp[i - coin] + 1)
    return dp[amount] if dp[amount] != float('inf') else -1`,
      javascript: `function coinChange(coins, amount) {
  let dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let coin of coins) {
    for (let i = coin; i <= amount; i++) {
      dp[i] = Math.min(dp[i], dp[i - coin] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`
    },
    testCases: [
      { input: '[1,2,5], 11', expected: '3' },
      { input: '[2], 3', expected: '-1' }
    ]
  }
];

export const GATE_PYQS = [
  {
    id: 'gate_1',
    year: 2024,
    subject: 'Operating Systems',
    topic: 'Process Synchronization',
    marks: 2,
    difficulty: 'Medium',
    question: 'Consider three processes P1, P2, and P3 sharing a counting semaphore S initialized to 2. If P1 calls wait(S), P2 calls wait(S), and P3 calls wait(S) in sequence, what is the value of S after all three calls execute?',
    options: ['2', '1', '0', '-1'],
    correctAnswer: 3,
    explanation: `Initial value of S = 2.
1. P1 calls wait(S) -> S becomes 2 - 1 = 1.
2. P2 calls wait(S) -> S becomes 1 - 1 = 0.
3. P3 calls wait(S) -> S becomes 0 - 1 = -1. (P3 is blocked and put into the semaphore queue).
Therefore, the value of S is -1.`,
    attempted: true,
    userAnswer: 3,
    isCorrect: true,
  },
  {
    id: 'gate_2',
    year: 2023,
    subject: 'Algorithms',
    topic: 'Dynamic Programming',
    marks: 2,
    difficulty: 'Hard',
    question: 'What is the tightest upper bound on the number of comparisons made by the Merge Sort algorithm to sort an array of N distinct elements in the worst case?',
    options: ['N log2(N)', 'N log2(N) - N + 1', 'N^2', '2^N'],
    correctAnswer: 1,
    explanation: `In the worst case of merge sort, merging two sorted lists of size K/2 requires at most K - 1 comparisons. Summing across all recursion tree levels yields T(N) = N log2(N) - N + 1 comparisons.`,
    attempted: false,
    userAnswer: null,
    isCorrect: null,
  },
  {
    id: 'gate_3',
    year: 2025,
    subject: 'DBMS',
    topic: 'Transactions & Concurrency',
    marks: 1,
    difficulty: 'Easy',
    question: 'Which of the following concurrency control protocols guarantees conflict serializability and freedom from deadlocks?',
    options: ['Strict Two-Phase Locking (2PL)', 'Timestamp Ordering Protocol', 'Basic Two-Phase Locking', 'Lock-based protocol without ordering'],
    correctAnswer: 1,
    explanation: `Timestamp Ordering Protocol ensures conflict serializability by assigning unique timestamps to transactions and checking order before read/write operations. Because transactions never wait for each other (older transactions abort newer ones), deadlocks are impossible.`,
    attempted: true,
    userAnswer: 0,
    isCorrect: false,
  },
  {
    id: 'gate_4',
    year: 2022,
    subject: 'Theory of Computation',
    topic: 'Regular Languages',
    marks: 1,
    difficulty: 'Easy',
    question: 'Let L1 be a context-free language and L2 be a regular language. Which of the following statements is ALWAYS true?',
    options: ['L1 ∩ L2 is context-free', 'L1 ∩ L2 is regular', 'L1 ∪ L2 is regular', 'L1 - L2 is regular'],
    correctAnswer: 0,
    explanation: `The intersection of a context-free language (CFL) and a regular language is ALWAYS context-free. CFLs are closed under intersection with regular languages.`,
    attempted: true,
    userAnswer: 0,
    isCorrect: true,
  },
  {
    id: 'gate_5',
    year: 2024,
    subject: 'Computer Networks',
    topic: 'TCP/IP Header & Congestion Control',
    marks: 2,
    difficulty: 'Medium',
    question: 'In a TCP connection, the Receiver Window size is 64 KB and the Congestion Window size is 32 KB. What is the maximum size of unacknowledged data the sender can transmit?',
    options: ['96 KB', '64 KB', '32 KB', '16 KB'],
    correctAnswer: 2,
    explanation: `The effective window size at the TCP sender is defined as: Minimum(Congestion Window, Receiver Window) = Min(32 KB, 64 KB) = 32 KB.`,
    attempted: false,
    userAnswer: null,
    isCorrect: null,
  }
];

export const INTERVIEW_QUESTIONS = [
  {
    id: 'intq_1',
    skill: 'React',
    type: 'Technical',
    level: 'Intermediate',
    question: 'Explain the difference between `useMemo` and `useCallback`. When should you use each?',
    idealAnswer: '`useMemo` memoizes the RESULT of a calculation function (value), whereas `useCallback` memoizes the FUNCTION instance itself across renders. Use `useCallback` when passing callbacks to optimized child components that rely on reference equality to prevent re-renders, and use `useMemo` to skip expensive re-computations.',
    tags: ['React', 'Hooks', 'Performance'],
  },
  {
    id: 'intq_2',
    skill: 'Python',
    type: 'Technical',
    level: 'Intermediate',
    question: 'How does Python handle memory management and Garbage Collection (GIL and reference counting)?',
    idealAnswer: 'Python uses reference counting as its primary memory management strategy. When an object reference count drops to zero, its memory is deallocated. Additionally, a cyclic garbage collector detects and cleans circular references. The GIL (Global Interpreter Lock) ensures only one thread executes Python bytecode at a time in CPython.',
    tags: ['Python', 'Memory', 'GIL'],
  },
  {
    id: 'intq_3',
    skill: 'DSA',
    type: 'Coding',
    level: 'Advanced',
    question: 'How would you detect a cycle in a Directed Graph vs an Undirected Graph?',
    idealAnswer: 'For Undirected Graphs: DFS with a parent pointer or Union-Find (Disjoint Set Union). For Directed Graphs: DFS with a recursion stack (colors: Unvisited, Visiting, Visited) or Kahn\'s Algorithm (BFS topological sort - if processed nodes < V, cycle exists).',
    tags: ['DSA', 'Graphs', 'DFS'],
  },
  {
    id: 'intq_4',
    skill: 'System Design',
    type: 'System Design',
    level: 'Advanced',
    question: 'How would you design a distributed rate limiter for a high-traffic API platform?',
    idealAnswer: 'Use Redis as a centralized key-value cache implementing the Sliding Window Counter algorithm or Token Bucket with Lua scripts to guarantee atomic operations across API nodes.',
    tags: ['System Design', 'Redis', 'Rate Limiting'],
  }
];
