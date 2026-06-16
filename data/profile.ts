import { SocialLink, Stat } from "@/types";

export const profile = {
  name: "Khriz Viyel P. Ellao",
  initials: "KE",
  tagline: "Backend Developer & Machine Learning Enthusiast",
  availability: "Available for opportunities",
  bio: "I am a curious and adaptable third-year BS Information Technology student with a strong interest in backend development, machine learning, and emerging technologies. I enjoy exploring new concepts, learning new tools, and building practical solutions — from ML-powered agricultural platforms to data processing and procurement management systems.",
  stats: [
    { id: "projects", value: "4", label: "Projects shipped" },
    { id: "year", value: "3rd yr", label: "BS InfoTech" },
    { id: "languages", value: "5+", label: "Languages" },
  ] satisfies Stat[],
  // NOTE: GitHub / LinkedIn handles below are placeholders — update with real URLs.
  socials: [
    {
      id: "email",
      label: "Email",
      handle: "khrizviyelellao@gmail.com",
      url: "mailto:khrizviyelellao@gmail.com",
      icon: "mail",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "viy122",
      url: "https://github.com/viy122",
      icon: "github",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "Khriz Viyel Ellao",
      url: "https://www.linkedin.com/in/khrizellao",
      icon: "linkedin",
    },
  ] satisfies SocialLink[],
};
