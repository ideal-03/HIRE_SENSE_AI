const roadmaps = {
  "Frontend Developer": [
    "Step 1: Master HTML5 semantics and accessibility",
    "Step 2: Learn CSS3 - Flexbox, Grid, animations, responsive design",
    "Step 3: JavaScript fundamentals - ES6+, DOM, events",
    "Step 4: Learn React - components, hooks, routing",
    "Step 5: State management with Redux or Context API",
    "Step 6: Build 2-3 portfolio projects",
    "Step 7: Learn Git & GitHub workflow",
    "Step 8: Deploy projects on Vercel/Netlify"
  ],
  "Backend Developer": [
    "Step 1: Master JavaScript - async, promises, closures",
    "Step 2: Learn Node.js - modules, file system, events",
    "Step 3: Build REST APIs with Express.js",
    "Step 4: Connect MongoDB with Mongoose",
    "Step 5: Implement JWT authentication",
    "Step 6: Learn error handling and middleware",
    "Step 7: Practice SQL and DBMS concepts",
    "Step 8: Deploy backend on Render/Railway"
  ],
  "Full Stack Developer": [
    "Step 1: HTML, CSS, JavaScript basics",
    "Step 2: React fundamentals",
    "Step 3: Node.js and Express.js",
    "Step 4: MongoDB with Mongoose",
    "Step 5: JWT auth (frontend + backend)",
    "Step 6: Build full-stack MERN projects",
    "Step 7: Git workflow and GitHub",
    "Step 8: Deploy full-stack application"
  ],
  "MERN Developer": [
    "Step 1: JavaScript ES6+ deep dive",
    "Step 2: React - components, hooks, routing",
    "Step 3: Redux or Context API",
    "Step 4: Node.js server-side programming",
    "Step 5: Express.js REST API development",
    "Step 6: MongoDB CRUD and aggregation",
    "Step 7: Connect MERN stack end-to-end",
    "Step 8: Build and deploy 2 MERN projects"
  ],
  "Java Developer": [
    "Step 1: Core Java - syntax, OOPs, exceptions",
    "Step 2: Java Collections Framework",
    "Step 3: Multithreading basics",
    "Step 4: JDBC for database connectivity",
    "Step 5: SQL and DBMS concepts",
    "Step 6: Spring Boot basics",
    "Step 7: Build REST API with Spring Boot",
    "Step 8: Practice DSA with Java"
  ],
  "Software Engineer Intern": [
    "Step 1: Master DSA - arrays, strings, recursion",
    "Step 2: Trees, graphs, dynamic programming",
    "Step 3: OOPs concepts with projects",
    "Step 4: SQL basics and DBMS",
    "Step 5: OS and CN fundamentals",
    "Step 6: Learn Git and GitHub",
    "Step 7: Build 1-2 web projects",
    "Step 8: Practice 50+ LeetCode problems"
  ],
  "SDE Beginner": [
    "Step 1: Pick a language: C++ or Java",
    "Step 2: Data Structures - arrays, linked lists, stacks, queues",
    "Step 3: Searching and sorting algorithms",
    "Step 4: Trees and graphs",
    "Step 5: Dynamic programming",
    "Step 6: OOPs design",
    "Step 7: DBMS and OS basics",
    "Step 8: Practice competitive programming"
  ]
};

const generateRoadmap = (matchedRoles) => {
  if (!matchedRoles || matchedRoles.length === 0) return [];
  const topRole = matchedRoles[0].roleName;
  return roadmaps[topRole] || [
    "Step 1: Identify your target role",
    "Step 2: Learn the required skills",
    "Step 3: Build projects to demonstrate skills",
    "Step 4: Create a strong GitHub profile",
    "Step 5: Prepare for technical interviews"
  ];
};

module.exports = { generateRoadmap };
