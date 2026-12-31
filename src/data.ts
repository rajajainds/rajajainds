export const web3formsKey: string = import.meta.env.VITE_WEB3FORMS_KEY ?? ""; // set in .env or in Vercel
export const email = "rajajainds@gmail.com";
export const social = [
  ["GitHub", "See my code", "M8 7l-5 5 5 5M16 7l5 5-5 5", "https://github.com/rajajainds"],
  ["LinkedIn", "Connect with me", "M4 8h16v12H4zM9 8V5h6v3M4 13h16", "https://www.linkedin.com/in/rajajainds"],
  ["Email", email, "M3 6h18v12H3zM3 7l9 7 9-7", `mailto:${email}`],
  ["WhatsApp", "Send a message", "M4 20l1.5-4.5A8 8 0 1 1 8.5 18.5z", "https://wa.me/916267798599"],
];
export const projects = [
  { id: "hook", name: "Hookline", url: "https://hooklines.vercel.app", repo: "https://github.com/rajajainds/Hookline",
    text: "Answer a few questions, get a DJ set, and hear each track start at its hook on two crossfading decks.",
    tags: ["React", "TypeScript", "FastAPI", "PostgreSQL", "YouTube API"] },
  { id: "chat", name: "Web Chat", url: "https://webchatt.duckdns.org", repo: "https://github.com/rajajainds/webchat",
    text: "Real-time one-to-one chat. Every message is saved before delivery and syncs across devices.",
    tags: ["FastAPI", "React 19", "WebSocket", "PostgreSQL", "MongoDB", "AWS EC2"] },
  { id: "pitch", name: "PitchSide", url: "https://pitchsidee.vercel.app", repo: "https://github.com/rajajainds/PitchSide",
    text: "Live cricket scores with predictions, a leaderboard and fan chat, streamed ball by ball.",
    tags: ["Next.js", "Fastify", "WebSocket", "PostgreSQL", "Sportmonks API"] },
];
export const layers = [["Browser", "React, Next.js"], ["API", "FastAPI, Fastify"], ["Data", "PostgreSQL, MongoDB"], ["Cloud", "AWS, Vercel, Render"]];
export const skills = [
  ["Backend APIs", "FastAPI, Fastify, SQLAlchemy and Pydantic.", "All three projects"],
  ["Real-time", "WebSocket streams and catch-up after a reconnect.", "Web Chat, PitchSide"],
  ["Data", "PostgreSQL, MongoDB and Alembic migrations.", "All three projects"],
  ["Frontend", "React, Next.js and TypeScript.", "All three projects"],
  ["Sign-in and security", "Google Sign-In, argon2id, rotating tokens and rate limits.", "Led by Web Chat"],
  ["Ship and test", "Docker, Nginx, AWS EC2, GitHub Actions, pytest and Vitest.", "All three projects"],
];
export const techRows: [string, string[]][] = [
  ["Backend and data", ["Python", "FastAPI", "Node.js", "Fastify", "SQLAlchemy", "Pydantic", "Alembic", "PostgreSQL", "MongoDB", "SQL", "REST APIs", "WebSocket", "JWT", "C/C++"]],
  ["Tools and deployment", ["AWS EC2", "Docker Compose", "Nginx", "Vercel", "Render", "Neon", "Git", "GitHub", "GitHub Actions", "VS Code", "pytest", "Vitest"]],
  ["Frontend", ["JavaScript", "TypeScript", "React", "Next.js", "Vite", "Tailwind CSS", "HTML", "CSS"]],
];
