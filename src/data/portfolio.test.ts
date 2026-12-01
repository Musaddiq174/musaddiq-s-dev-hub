import { strict as assert } from "node:assert";
import { test } from "node:test";
import { experience, profile, skillGroups } from "./portfolio.ts";

test("profile introduction matches the supplied developer positioning", () => {
  assert.equal(profile.title, "Python & Generative AI Developer");
  assert.equal(profile.subtitle, "Django & FastAPI · REST APIs · LLMs & RAG");
  assert.equal(
    profile.intro,
    "I build backend APIs and AI-powered web applications using Python, Django, and FastAPI. I work with LLM APIs, RAG, and LangChain, and pair them with React and Next.js to take features from database to interface, with a focus on clean code, secure authentication, and practical problem-solving.",
  );
});

const expectedSkillGroups = [
  {
    title: "Generative AI",
    items: [
      "LLM APIs (OpenAI, Claude, Gemini)",
      "LangChain",
      "RAG",
      "Embeddings",
      "Prompt Engineering",
      "Tool / Function Calling",
      "LangGraph",
      "AI Agents",
    ],
    learningItems: ["LangGraph", "AI Agents"],
  },
  {
    title: "Backend Development",
    items: [
      "Python",
      "Django",
      "Django REST Framework",
      "FastAPI",
      "REST APIs",
      "Authentication",
      "API Integration",
    ],
  },
  { title: "Databases & Vector Stores", items: ["SQL", "SQLite", "MySQL", "Chroma", "FAISS"] },
  {
    title: "Frontend",
    items: [
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Responsive Web Design",
    ],
  },
  {
    title: "Programming",
    items: ["Python", "JavaScript", "TypeScript", "C", "C++", "OOP", "Data Structures"],
  },
  {
    title: "Tools & Cloud",
    items: ["Git", "GitHub", "Postman", "PyCharm", "Vercel", "AWS Cloud Foundations"],
  },
  {
    title: "SEO & Content Creation",
    items: [
      "SEO Content Writing",
      "Keyword Research",
      "On-Page SEO",
      "Product Description Writing",
      "Content Optimization",
      "Meta Title & Description Optimization",
      "Shopify",
      "Website Content Management",
    ],
  },
  {
    title: "Professional Skills",
    items: [
      "Problem Solving",
      "Team Collaboration",
      "Testing",
      "Debugging",
      "Deployment",
      "Clean Code",
      "Continuous Learning",
    ],
  },
];

test("SehgalMotors employment uses the supplied duration without invented details", () => {
  const job = experience.find((entry) => entry.company === "SehgalMotors.pk");
  assert.equal(job?.period, "May 2025 – August 2026");
  assert.equal(job?.location, undefined);
  assert.equal(job?.highlight, undefined);
  assert.equal(
    "skills" in (job ?? {}),
    false,
    "experience card must not carry skill pills",
  );
});

test("education dates use the supplied graduation wording", () => {
  assert.equal(profile.education.period, "Graduated 2025");
});

test("technical toolkit categories, order, content, and learning items match the request", () => {
  assert.deepEqual(skillGroups, expectedSkillGroups);
});
