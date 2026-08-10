const suggestionMap = {
  "JavaScript": "Master JavaScript fundamentals: closures, promises, async/await, and ES6+ features.",
  "React": "Build 2-3 React projects. Learn Hooks, React Router, and state management.",
  "Node.js": "Learn Node.js event loop, modules, file system, and build a basic server.",
  "Express.js": "Build REST APIs with Express.js - routing, middleware, and error handling.",
  "MongoDB": "Practice MongoDB CRUD, aggregation pipelines, and Mongoose schema design.",
  "HTML": "Learn semantic HTML5, accessibility, and form elements.",
  "CSS": "Master Flexbox, Grid, animations, and responsive design techniques.",
  "SQL": "Practice SQL queries: SELECT, JOIN, GROUP BY, and subqueries.",
  "DBMS": "Study ER diagrams, normalization (1NF-3NF), ACID properties, and transactions.",
  "DSA": "Follow Striver's DSA sheet. Practice arrays, linked lists, trees, and dynamic programming.",
  "OOPs": "Master 4 pillars: Encapsulation, Abstraction, Inheritance, Polymorphism with examples.",
  "Java": "Build projects in Java. Learn collections, exception handling, and multithreading.",
  "Git": "Learn Git workflow: commit, branch, merge, rebase, and resolve conflicts.",
  "GitHub": "Create a strong GitHub profile with pinned projects and proper READMEs.",
  "REST API": "Learn REST principles: HTTP methods, status codes, request/response structure.",
  "JWT": "Implement JWT authentication: token generation, verification, refresh tokens.",
  "Docker": "Learn Docker basics: containers, images, Dockerfile, and docker-compose.",
  "TypeScript": "Learn TypeScript types, interfaces, generics, and integrate with React/Node.",
  "OS": "Study OS concepts: process scheduling, memory management, deadlock, semaphores.",
  "CN": "Study CN: OSI model, TCP/IP, HTTP/HTTPS, DNS, and basic network security.",
  "C++": "Practice C++ STL: vectors, maps, sets, and implement DSA using C++.",
  "Problem Solving": "Practice daily on LeetCode or HackerRank. Start with easy problems.",
  "Spring Boot": "Build REST APIs with Spring Boot. Learn dependency injection and JPA.",
  "Redux": "Learn Redux fundamentals: store, actions, reducers, and connect with React.",
  "Firebase": "Integrate Firebase: authentication, Firestore database, and hosting.",
  "Python": "Learn Python for scripting, data processing, or backend development."
};

const generateSuggestions = (missingSkills) => {
  const suggestions = [];
  for (const skill of missingSkills.slice(0, 8)) {
    if (suggestionMap[skill]) {
      suggestions.push(suggestionMap[skill]);
    } else {
      suggestions.push(`Learn ${skill} and build at least one project using it.`);
    }
  }
  if (suggestions.length === 0) {
    suggestions.push("Great skill set! Focus on building more real-world projects.");
    suggestions.push("Contribute to open-source projects on GitHub.");
    suggestions.push("Prepare for system design questions.");
  }
  return suggestions;
};

module.exports = { generateSuggestions };
