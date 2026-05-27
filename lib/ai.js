/**
 * AI Simulation Layer
 * This module will be replaced with real Gemini API calls later.
 */

export const analyzeCV = async (cvText) => {
  // Simulate delay
  await new Promise(r => setTimeout(r, 1500));
  return {
    skills: ["React", "Next.js", "Tailwind CSS", "JavaScript"],
    experience: "Entry Level",
    missingSkills: ["TypeScript", "Unit Testing"],
    projectQuality: "High",
    matchScore: 85
  };
};

export const rankCandidates = async (jobId, candidates) => {
  return candidates
    .map(c => ({ ...c, aiScore: Math.floor(Math.random() * 20) + 80 }))
    .sort((a, b) => b.aiScore - a.aiScore);
};

export const suggestSkills = (userProfile) => {
  return ["TypeScript", "GraphQL", "Docker"];
};

export const recommendCourses = (skillGaps) => {
  return [
    { title: "TypeScript Full Course", platform: "YouTube", url: "https://youtube.com" },
    { title: "Advanced React Patterns", platform: "Udemy", url: "https://udemy.com" }
  ];
};

export const matchJobs = (userProfile, jobs) => {
  return jobs.map(j => ({ ...j, matchPercentage: Math.floor(Math.random() * 30) + 70 }));
};

export const generateCareerPath = (userProfile) => {
  return [
    { year: "2026", goal: "Junior Frontend Developer" },
    { year: "2027", goal: "Mid-level React Engineer" },
    { year: "2028", goal: "Senior Frontend Lead" }
  ];
};

export const trackAIUsage = (action, userId) => {
  const usage = JSON.parse(localStorage.getItem('ai_usage') || '[]');
  usage.push({ action, userId, timestamp: new Date().toISOString() });
  localStorage.setItem('ai_usage', JSON.stringify(usage));
};
