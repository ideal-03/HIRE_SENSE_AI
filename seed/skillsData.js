const skillsData = [
  // Programming Languages
  { skillName: "Java", category: "Programming Languages", synonyms: ["java", "java programming", "core java"] },
  { skillName: "C++", category: "Programming Languages", synonyms: ["c++", "cpp", "c plus plus"] },
  { skillName: "C", category: "Programming Languages", synonyms: [" c ", "c language", "c programming"] },
  { skillName: "Python", category: "Programming Languages", synonyms: ["python", "python3", "py"] },
  { skillName: "JavaScript", category: "Programming Languages", synonyms: ["javascript", "js", "ecmascript", "es6", "es2015"] },
  { skillName: "TypeScript", category: "Programming Languages", synonyms: ["typescript", "ts"] },
  { skillName: "PHP", category: "Programming Languages", synonyms: ["php"] },
  { skillName: "Ruby", category: "Programming Languages", synonyms: ["ruby", "ruby on rails", "rails"] },
  { skillName: "Go", category: "Programming Languages", synonyms: ["golang", "go language"] },
  { skillName: "Kotlin", category: "Programming Languages", synonyms: ["kotlin"] },
  { skillName: "Swift", category: "Programming Languages", synonyms: ["swift", "swiftui"] },

  // Web Development - Frontend
  { skillName: "HTML", category: "Web Development", synonyms: ["html", "html5", "hypertext markup"] },
  { skillName: "CSS", category: "Web Development", synonyms: ["css", "css3", "cascading style sheets"] },
  { skillName: "React", category: "Web Development", synonyms: ["react", "reactjs", "react.js"] },
  { skillName: "Angular", category: "Web Development", synonyms: ["angular", "angularjs", "angular2+"] },
  { skillName: "Vue.js", category: "Web Development", synonyms: ["vue", "vuejs", "vue.js"] },
  { skillName: "Bootstrap", category: "Web Development", synonyms: ["bootstrap", "bootstrap4", "bootstrap5"] },
  { skillName: "Tailwind CSS", category: "Web Development", synonyms: ["tailwind", "tailwindcss"] },
  { skillName: "Redux", category: "Web Development", synonyms: ["redux", "react redux"] },
  { skillName: "Next.js", category: "Web Development", synonyms: ["nextjs", "next.js", "next"] },

  // Web Development - Backend
  { skillName: "Node.js", category: "Backend Development", synonyms: ["nodejs", "node.js", "node"] },
  { skillName: "Express.js", category: "Backend Development", synonyms: ["express", "expressjs", "express.js"] },
  { skillName: "Django", category: "Backend Development", synonyms: ["django"] },
  { skillName: "Flask", category: "Backend Development", synonyms: ["flask"] },
  { skillName: "Spring Boot", category: "Backend Development", synonyms: ["spring", "springboot", "spring boot", "spring mvc"] },
  { skillName: "REST API", category: "Backend Development", synonyms: ["rest api", "restful api", "rest", "api development", "restful"] },
  { skillName: "GraphQL", category: "Backend Development", synonyms: ["graphql"] },
  { skillName: "JWT", category: "Backend Development", synonyms: ["jwt", "json web token", "authentication", "token based auth"] },

  // Databases
  { skillName: "MongoDB", category: "Databases", synonyms: ["mongodb", "mongo", "mongoose"] },
  { skillName: "MySQL", category: "Databases", synonyms: ["mysql", "sql", "my sql"] },
  { skillName: "PostgreSQL", category: "Databases", synonyms: ["postgresql", "postgres", "psql"] },
  { skillName: "SQL", category: "Databases", synonyms: ["sql", "structured query language", "database query"] },
  { skillName: "Firebase", category: "Databases", synonyms: ["firebase", "firestore"] },
  { skillName: "Redis", category: "Databases", synonyms: ["redis", "redis cache"] },

  // Core CS Subjects
  { skillName: "DSA", category: "Core CS", synonyms: ["dsa", "data structures", "algorithms", "data structures and algorithms"] },
  { skillName: "OOPs", category: "Core CS", synonyms: ["oops", "oop", "object oriented", "object oriented programming"] },
  { skillName: "DBMS", category: "Core CS", synonyms: ["dbms", "database management system", "database management"] },
  { skillName: "OS", category: "Core CS", synonyms: ["os", "operating system", "operating systems"] },
  { skillName: "CN", category: "Core CS", synonyms: ["cn", "computer networks", "networking", "network"] },
  { skillName: "OOAD", category: "Core CS", synonyms: ["ooad", "object oriented analysis", "system design"] },

  // Tools & DevOps
  { skillName: "Git", category: "Tools", synonyms: ["git", "version control", "git commands"] },
  { skillName: "GitHub", category: "Tools", synonyms: ["github", "git hub"] },
  { skillName: "Docker", category: "Tools", synonyms: ["docker", "containerization", "docker container"] },
  { skillName: "Linux", category: "Tools", synonyms: ["linux", "ubuntu", "unix", "bash", "shell scripting"] },
  { skillName: "Postman", category: "Tools", synonyms: ["postman", "api testing"] },
  { skillName: "VS Code", category: "Tools", synonyms: ["vscode", "vs code", "visual studio code"] },

  // Problem Solving
  { skillName: "Problem Solving", category: "Problem Solving", synonyms: ["problem solving", "competitive programming", "leetcode", "hackerrank", "codeforces"] },

  // JDBC
  { skillName: "JDBC", category: "Backend Development", synonyms: ["jdbc", "java database connectivity"] }
];

module.exports = skillsData;
