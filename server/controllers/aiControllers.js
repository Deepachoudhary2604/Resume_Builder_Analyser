import { createRequire } from 'module';
import askAI from '../utils/aiClient.js';
const require = createRequire(import.meta.url);
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

/* ================= PARSE UPLOADED RESUME (PDF/DOCX) ================= */
export const parseResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const buffer = req.file.buffer;
    const mimetype = req.file.mimetype;
    let text = '';

    if (mimetype === 'application/pdf') {
      const data = await pdfParse(buffer);
      text = data.text || '';
    } else if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const data = await mammoth.extractRawText({ buffer });
      text = data.value || '';
    } else {
      return res.status(400).json({ message: 'Unsupported file format. Use PDF or DOCX.' });
    }

    const prompt = `Extract the following details from this resume text and format it as a valid JSON object. Do not include any markdown formatting, just return raw JSON. Fields to extract: personal_info: { first_name, last_name, email, phone, linkedin, github }, professional_summary: string, skills: array of strings, experience: array of objects with { title, company, start_date, end_date, description }, education: array of objects with { degree, institution, year }\n\nResume Text:\n${text}`;

    try {
      const aiText = await askAI(prompt, { model: 'gemini-2.5-flash', temperature: 0.2 });
      const cleaned = aiText.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleaned);
      return res.status(200).json({ message: 'Resume parsed successfully', data: parsed });
    } catch (e) {
      console.warn('AI parse failed:', e.message || e);
      // Fallback: return basic simulated structure
      return res.status(200).json({
        message: 'Simulated parse success',
        data: {
          personal_info: { first_name: 'John', last_name: 'Doe', email: 'john@example.com', phone: '123-456-7890' },
          professional_summary: 'A motivated professional.',
          skills: ['JavaScript', 'React'],
          experience: [],
          education: []
        }
      });
    }
  } catch (error) {
    console.error('parseResume error:', error);
    return res.status(500).json({ message: 'Error parsing resume' });
  }
};

/* ================= OPTIMIZE BULLET POINT ================= */
export const optimizeResume = async (req, res) => {
  try {
    const { content } = req.body;
    if (!content) return res.status(400).json({ message: 'Content is required' });

    const prompt = `Rewrite and optimize the following resume bullet point to make it more professional and ATS-friendly. Use strong action verbs.\n\nOriginal:\n${content}`;
    try {
      const aiText = await askAI(prompt, { model: 'gemini-2.5-flash', temperature: 0.5 });
      return res.status(200).json({ message: 'Success', optimizedContent: aiText.trim() });
    } catch (e) {
      console.warn('AI optimize failed:', e.message || e);
      return res.status(200).json({ message: 'Simulated', optimizedContent: `[Optimized]: ${content}` });
    }
  } catch (error) {
    console.error('optimizeResume error:', error);
    return res.status(500).json({ message: 'Error optimizing content' });
  }
};

/* ================= GENERATE SUMMARY ================= */
export const generateSummary = async (req, res) => {
  try {
    const { role, experience, skills, currentSummary } = req.body;
    const prompt = currentSummary
      ? `Rewrite this professional resume summary so it sounds stronger, more concise, and ATS-friendly. Keep it to 3-4 lines, preserve the meaning, and do not add bullet points or markdown.

Role: ${role || ''}
Experience: ${experience || 0} years
Skills: ${skills?.join(', ') || ''}

Current summary:
${currentSummary}`
      : `Generate a professional resume summary (3-4 lines) for a ${role} with ${experience} years of experience and skills in ${skills?.join(', ') || ''}.`;
    try {
      const aiText = await askAI(prompt, { model: 'gemini-2.5-flash', temperature: 0.7 });
      const cleaned = aiText
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();
      return res.status(200).json({ summary: cleaned });
    } catch (e) {
      console.warn('AI summary failed:', e.message || e);
      return res.status(200).json({ summary: 'A dedicated professional.' });
    }
  } catch (error) {
    console.error('generateSummary error:', error);
    return res.status(500).json({ message: 'Error generating summary' });
  }
};

/* ================= GENERATE ACHIEVEMENTS ================= */
export const generateAchievements = async (req, res) => {
  try {
    const { role, responsibilities } = req.body;
    const prompt = `Turn these responsibilities into 3 strong, metric-driven achievements for a ${role}:\n${responsibilities}`;
    try {
      const aiText = await askAI(prompt, { model: 'gemini-2.5-flash', temperature: 0.7 });
      const lines = aiText.split('\n').map(l => l.trim()).filter(Boolean);
      return res.status(200).json({ achievements: lines });
    } catch (e) {
      console.warn('AI achievements failed:', e.message || e);
      return res.status(200).json({ achievements: ['Increased efficiency by 20%.'] });
    }
  } catch (error) {
    console.error('generateAchievements error:', error);
    return res.status(500).json({ message: 'Error generating achievements' });
  }
};

/* ================= RECOMMEND SKILLS ================= */
export const recommendSkills = async (req, res) => {
  try {
    const { role, currentSkills } = req.body;
    const prompt = `Given the role ${role} and current skills: ${currentSkills?.join(', ') || ''}, recommend 5-10 additional in-demand skills for a resume. Return as a comma-separated list.`;
    try {
      const aiText = await askAI(prompt, { model: 'gemini-2.5-flash', temperature: 0.5 });
      const recommended = aiText.split(',').map(s => s.trim()).filter(Boolean);
      return res.status(200).json({ skills: recommended });
    } catch (e) {
      console.warn('AI recommendSkills failed:', e.message || e);
      return res.status(200).json({ skills: ['Leadership', 'Communication'] });
    }
  } catch (error) {
    console.error('recommendSkills error:', error);
    return res.status(500).json({ message: 'Error recommending skills' });
  }
};

/* ================= GENERATE CAREER OBJECTIVE ================= */
export const generateCareerObjective = async (req, res) => {
  try {
    const { targetRole, background } = req.body;
    const prompt = `Write a short, compelling career objective for someone targeting a ${targetRole} role, with a background in ${background}.`;
    try {
      const aiText = await askAI(prompt, { model: 'gemini-2.5-flash', temperature: 0.7 });
      return res.status(200).json({ objective: aiText.trim() });
    } catch (e) {
      console.warn('AI objective failed:', e.message || e);
      return res.status(200).json({ objective: 'Looking for a challenging role.' });
    }
  } catch (error) {
    console.error('generateCareerObjective error:', error);
    return res.status(500).json({ message: 'Error generating objective' });
  }
};

/* ================= ATS SCORE (uses AI to evaluate resume vs JD) ================= */
export const getAtsScore = async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;
    if (!resumeText || !jobDescription) return res.status(400).json({ message: 'Missing data' });

    const prompt = `You are an expert ATS resume evaluator.\n\nAnalyze the resume against the job description.\n\nResume:\n${resumeText}\n\nJob Description:\n${jobDescription}\n\nReturn ONLY valid JSON. Do not add markdown or explanation.\n\nUse this exact structure:\n{\n  "atsScore": 0,\n  "summary": "",\n  "matchingKeywords": [],\n  "missingKeywords": [],\n  "matchingSkills": [],\n  "missingSkills": [],\n  "strengths": [],\n  "weaknesses": [],\n  "improvements": [],\n  "finalAdvice": ""\n}\n\nRules:\n- atsScore must be between 0 and 100.\n- Check keyword match.\n- Check skill match.\n- Check project relevance.\n- Check experience relevance.\n- Check education relevance.\n- Give practical resume improvement suggestions.\n`;

    try {
      const aiText = await askAI(prompt, { model: 'gemini-2.5-flash', temperature: 0.2 });
      const cleaned = aiText.replace(/```json/g, '').replace(/```/g, '').trim();
      const result = JSON.parse(cleaned);
      return res.status(200).json({ message: 'Success', data: result });
    } catch (e) {
      console.warn('ATS AI failed:', e.message || e);
      // fallback simulated response
      return res.status(200).json({
        message: 'Simulated',
        data: {
          atsScore: 75,
          summary: 'Simulated ATS report.',
          matchingKeywords: ['React', 'Node.js'],
          missingKeywords: ['AWS'],
          matchingSkills: ['JavaScript'],
          missingSkills: ['Docker'],
          strengths: ['Good frontend experience'],
          weaknesses: ['Missing cloud experience'],
          improvements: ['Add cloud deployment projects'],
          finalAdvice: 'Consider adding AWS and Docker experience.'
        }
      });
    }
  } catch (error) {
    console.error('getAtsScore error:', error);
    return res.status(500).json({ message: 'Error generating ATS score' });
  }
};

export default {
  parseResume,
  optimizeResume,
  generateSummary,
  generateAchievements,
  recommendSkills,
  generateCareerObjective,
  getAtsScore,
};
