export type Technology = {
  id: string;
  name: string;
  icon: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  image: string; // URL da imagem do projeto
  href: string;
  stats?: string; // Valor opcional configurável pelo usuário (ex: "1M+ Visitas")
};

export type ToolLink = {
  id: string;
  name: string;
  icon: string;
  href: string;
};

export type LanguageSkill = {
  id: string;
  name: string;
  level: number;
  icon: string;
};

export type SiteContent = {
  hero: {
    headline: string;
    subheadline: string;
    typingPhrases: string[];
  };
  technologies: Technology[];
  projects: Project[];
  tools: ToolLink[];
  languages: LanguageSkill[];
};
