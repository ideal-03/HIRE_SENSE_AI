const calculateATSScore = (extractedSkills, extractedText, jobRoles) => {
  let score = 0;
  const text = extractedText.toLowerCase();

  // Contact Info (10 pts)
  if (/@/.test(text) || /email/i.test(text)) score += 5;
  if (/phone|mobile|\+91|contact/i.test(text)) score += 5;

  // Education (10 pts)
  if (/b\.?tech|b\.?e\.|bachelor|degree|university|college|cgpa|gpa|10th|12th|graduation/i.test(text)) score += 10;

  // Skills Count (20 pts)
  const skillCount = extractedSkills.length;
  if (skillCount >= 15) score += 20;
  else if (skillCount >= 10) score += 15;
  else if (skillCount >= 6) score += 10;
  else if (skillCount >= 3) score += 5;

  // Projects (15 pts)
  if (/project/i.test(text)) score += 10;
  if (/github|deployed|live link|hosted/i.test(text)) score += 5;

  // Keywords (20 pts)
  const actionWords = ["built", "developed", "implemented", "designed", "optimized", "integrated", "created", "managed", "led"];
  const foundActions = actionWords.filter(w => text.includes(w));
  score += Math.min(foundActions.length * 3, 20);

  // Technical Depth (15 pts)
  const techCategories = new Set();
  const Programming = ["java", "javascript", "python", "c++", "c"];
  const WebDev = ["html", "css", "react", "node", "express"];
  const DB = ["mongodb", "sql", "mysql", "postgresql"];
  const Tools = ["git", "github", "docker"];

  if (Programming.some(t => text.includes(t))) techCategories.add("programming");
  if (WebDev.some(t => text.includes(t))) techCategories.add("web");
  if (DB.some(t => text.includes(t))) techCategories.add("db");
  if (Tools.some(t => text.includes(t))) techCategories.add("tools");

  score += techCategories.size * 4;

  // Resume Completeness (10 pts)
  if (/internship|experience|work experience/i.test(text)) score += 5;
  if (/certification|course|achievement|award/i.test(text)) score += 5;

  return Math.min(score, 100);
};

module.exports = { calculateATSScore };
