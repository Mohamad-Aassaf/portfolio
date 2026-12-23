const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Mohamad Assaf",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  email: "mohamad.assaf.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohamad-assaf-91aba22a4",
  github: "https://github.com/Mohamad-Aassaf",
  cv: "/cv/mohamad-assaf-cv.pdf",
};
