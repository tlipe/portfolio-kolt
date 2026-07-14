import { SiteContent } from "@/types/content";

export const siteContent: SiteContent = {
  hero: {
    headline: "O_Kolt",
    subheadline:
      "Desenvolvedor Roblox Studio com mais de 10 anos de experiência criando mundos imersivos e sistemas complexos.",
    typingPhrases: [
      "Especialista em Lua",
      "Game Design Avançado",
      "Sistemas Escaláveis",
      "10 Anos de Código"
    ]
  },
  technologies: [
    { id: "roblox", name: "Roblox Studio", icon: "roblox" },
    { id: "lua", name: "Lua", icon: "lua" },
    { id: "typescript", name: "TypeScript", icon: "typescript" },
    { id: "node", name: "Node.js", icon: "node" },
    { id: "react", name: "React", icon: "react" },
    { id: "git", name: "Git", icon: "git" },
    { id: "blender", name: "Blender", icon: "blender" }
  ],
  projects: [
    {
      id: "project-1",
      name: "Nome do Projeto 1",
      description: "Descrição épica do seu jogo ou sistema no Roblox.",
      image: "/projects/project1.jpg", // Adicione suas imagens em public/projects/
      href: "https://www.roblox.com/games/...",
      stats: "5M+ Visitas"
    },
    {
      id: "project-2",
      name: "Nome do Projeto 2",
      description: "Outro projeto incrível desenvolvido por você.",
      image: "/projects/project2.jpg",
      href: "https://www.roblox.com/games/...",
      stats: "1.2M+ Visitas"
    },
    {
      id: "project-3",
      name: "Nome do Projeto 3",
      description: "Sistema complexo de backend para jogos.",
      image: "/projects/project3.jpg",
      href: "https://github.com/...",
      stats: "Open Source"
    }
  ],
  tools: [
    { id: "github", name: "GitHub", icon: "github", href: "https://github.com/tlipe" },
    { id: "roblox-dev", name: "DevForum", icon: "roblox", href: "https://devforum.roblox.com/u/py_mp4/summary" },
    {
      id: "rest",
      name: "REST API",
      icon: "api",
      href: "https://restfulapi.net/"
    },
    {
      id: "langgraph",
      name: "LangGraph",
      icon: "langgraph",
      href: "https://langchain-ai.github.io/langgraph/"
    }
  ],
  languages: [
    { id: "lua", name: "Lua", level: 100, icon: "lua" },
    { id: "typescript", name: "TypeScript", level: 90, icon: "typescript" },
    { id: "python", name: "Python", level: 85, icon: "python" },
    { id: "rust", name: "Rust", level: 75, icon: "rust" }
  ]
};
