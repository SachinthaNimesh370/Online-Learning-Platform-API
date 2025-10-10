const Course = require('../models/Course');

// Prefer global fetch (Node 18+). If not available, lazy-load node-fetch.
let fetchImpl;
const getFetch = async () => {
  if (fetchImpl) return fetchImpl;
  if (typeof global.fetch === 'function') {
    fetchImpl = global.fetch.bind(global);
    return fetchImpl;
  }
  // dynamic import to avoid hard dependency
  const { default: nodeFetch } = await import('node-fetch');
  fetchImpl = nodeFetch;
  return fetchImpl;
};

const buildPrompt = (userRequirement, courses) => {
  // Prepare a professional instruction for the model
  const instruction = `You are an expert learning advisor. A student provided the following requirement:\n"${userRequirement}"\n\nGiven the courses below (id, title, description), suggest the most suitable courses and explain why each is relevant. Provide a short actionable learning plan and recommended next steps. Keep the tone professional and concise.`;

  const courseList = courses.map(c => `- [${c._id}] ${c.title}: ${c.description || 'No description'}`).join('\n');

  return `${instruction}\n\nCourses:\n${courseList}\n\nRespond as the learning advisor.`;
};

const callOpenAI = async (prompt) => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error('OpenAI API key not configured');

  const fetch = await getFetch();
  const res = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-3', // or gpt-4.1, gpt-4o, etc.
      input: prompt
    })
  });

  if (!res.ok) {
    let text = await res.text();
    try {
      text = text.replace(/sk-[A-Za-z0-9-_]+/g, 'sk-REDACTED');
    } catch {}
    throw new Error(`OpenAI error: ${res.status} ${text}`);
  }

  const data = await res.json();
  return data.output[0].content[0].text;
};




const generateChatResponse = async (userRequirement) => {
  // Fetch course basic details
  const courses = await Course.find({}, 'title description').lean();

  const prompt = buildPrompt(userRequirement, courses);

  const reply = await callOpenAI(prompt);
  return reply;
};

module.exports = { generateChatResponse };
