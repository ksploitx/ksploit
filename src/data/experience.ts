import { ExperienceEntry } from "@/types";

export const experience: ExperienceEntry[] = [
  {
    id: "wyreflow-tech-lead",
    codename: "WYREFLOW://",
    title: "Technical Lead – Backend",
    company: "Wyreflow Technologies",
    duration: "Aug 2026 – Nov 2026",
    location: "Bhopal, M.P. / Hybrid",
    bullets: [
      "Developed and maintained RESTful APIs for Hireshala, a job and internship platform with 20+ backend modules using Node.js, Express.js, and MongoDB.",
      "Implemented backend features involving authentication, JWT, RBAC, job management, recruiter workflows, candidate applications, and administrative operations.",
      "Designed and optimized MongoDB schemas, API validation, middleware, and backend integrations; worked with Redis, Cloudinary, and third-party service integrations.",
      "Conducted code reviews, debugged backend issues, and performed API testing and documentation using Swagger and Postman, identifying security and reliability risks.",
    ],
    tech: ["Node.js", "Express", "MongoDB", "Swagger", "PostgreSQL", "Docker", "Postman"],
    logoUrl: "/images/logos/wyreflow.png",
  },
];
