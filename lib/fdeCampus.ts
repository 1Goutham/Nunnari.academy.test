/*
 * Forward Deployed Engineering (FDE): Campus Program. The page's copy, in the order the page shows it.
 * Source: content pack v1 (programs/fde-campus-program.md), confirmed by Navaneeth on 1 Dec 2026.
 * For colleges only: linked from the "For colleges and companies" band on the home page, never listed
 * with the individual programs. No public price. No partner college is named on this page.
 */
export const path = "/partner/fde-campus-program";
export const name = "Forward Deployed Engineering (FDE): Campus Program";
export const cta = "Bring this program to your campus";
export const topic = "FDE Campus Program (Institution)";

export const overview = [
  "Companies adopting AI need engineers who can take an AI system from a demo to something real people use every day. That is what a forward deployed engineer does.",
  "This program builds that skill on your campus: students learn to code, build with AI, evaluate, deploy and support a working system for a real group of users, guided by engineers from Nunnari Labs who do this work for clients.",
  "Graduates are deployment-literate engineers, ready for internships in AI engineering and forward deployed roles.",
];

export const glance: { k: string; v: string }[] = [
  { k: "Duration", v: "6 months (one academic half-year, with a break for semester exams)" },
  { k: "Guided hours", v: "About 300, Monday to Friday on campus" },
  { k: "Cohort", v: "15 to 25 selected students (typically 20)" },
  { k: "Mentoring", v: "1 industry mentor for every 4 students" },
  { k: "Structure", v: "13 modules, 4 projects that build on each other, 5 assessment gates" },
  { k: "Credential", v: "Certificate in Deployment Engineering Foundations, with a digital badge for students who clear all five gates" },
];

export const forWho = [
  "Engineering colleges and universities that want an industry-grade AI program for their best students",
  "Final-year (or pre-final-year) students in CSE, IT, AI and DS, ECE and related branches, selected through a screening",
];

export const learn: { title: string; text: string }[] = [
  { title: "Engineering foundations", text: "Python, Git and worktrees, backend APIs, databases including vector databases" },
  { title: "Building with AI", text: "LLMs, prompting, RAG, agents, MCP, AI coding agents for working with existing code" },
  { title: "Evaluation", text: "Test sets, quality metrics, catching and fixing failures" },
  { title: "Deployment", text: "Cloud deployment, monitoring, cost and reliability" },
  { title: "Responsible deployment", text: "Safety, privacy and safeguards before go-live" },
  { title: "Working with users", text: "Discovery, stakeholder communication (assessed through role-plays), and supporting a live system" },
  { title: "Career readiness", text: "Portfolio, interview preparation and a final individual evaluation" },
];

export const projects = "Four projects build on each other and end in a field project: each team deploys an AI system for a real user group, such as a partner company or a college department, and supports it after go-live.";
export const assessment = "Five gates through the program check skills at each stage, from fundamentals to go-live. A panel evaluation and viva at the end decide the certificate.";
export const provides = {
  college: "Lab space, classrooms, internet, and a faculty coordinator.",
  academy: "The curriculum, lead trainers, industry mentors, lab support, tools and assessments.",
};
