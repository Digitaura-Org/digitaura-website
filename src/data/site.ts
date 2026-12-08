import siteData from "./site.json";

/**
 * Facts, technologies and clients copied from the portfolio at kareem-shaban.com,
 * presented here as company information.
 * Don't edit site.json by hand; refresh it with `npm run sync:portfolio`.
 */
export interface Stat {
  title: string;
  value: string;
}

export interface Client {
  name: string;
  website?: string;
  logo?: string;
}

export const clients: Client[] = siteData.clients;

/** The portfolio's facts describe a person; reword the ones that don't fit a company. */
export const companyStats: Stat[] = siteData.facts.map((fact) => {
  switch (fact.title) {
    case "Companies Worked With": // employers, so show the number of clients instead
      return { title: "Clients Served", value: String(clients.length) };
    case "Projects Completed":
      return { title: "Projects Delivered", value: fact.value };
    default:
      return fact;
  }
});

const technologyNames: Record<string, string> = {
  Css: "CSS",
  Html: "HTML",
  "React Js": "React",
  Tailwind: "Tailwind CSS",
};

export const technologies: string[] = siteData.technologies.map((name) => technologyNames[name] ?? name);

/** Company social profiles, maintained by hand. */
export const socialLinks = {
  instagram: "https://www.instagram.com/devarena_8",
  youtube: "https://www.youtube.com/@Dev-Arena-ls",
};
