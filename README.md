# Portfolio Profissional

Este é um portfolio profissional desenvolvido com **Next.js**, **TypeScript**, e **CSS Modules**, focado em performance, design industrial moderno e animações fluidas.

## 🚀 Tecnologias

- **Framework:** [Next.js 15](https://nextjs.org/)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Estilização:** CSS Modules
- **Animações:** [Framer Motion](https://www.framer.com/motion/)
- **Ícones:** [React Icons](https://react-icons.github.io/react-icons/)
- **Testes:** [Vitest](https://vitest.dev/) & React Testing Library

## 🛠️ Instalação e Configuração

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/seu-usuario/portfolio.git
    cd portfolio
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Execute o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```
    O projeto estará disponível em `http://localhost:3000`.

## 📂 Estrutura do Projeto

```
portfolio/
├── src/
│   ├── app/              # Páginas e layouts (App Router)
│   ├── components/       # Componentes React reutilizáveis
│   ├── styles/           # Arquivos CSS Modules
│   ├── scripts/          # Lógica e dados (CMS simples)
│   ├── types/            # Definições de tipos TypeScript
│   └── tests/            # Configuração de testes
├── public/               # Arquivos estáticos
└── vitest.config.ts      # Configuração do Vitest
```

## 📝 Gerenciamento de Conteúdo (CMS Simples)

Todo o conteúdo do site (textos, projetos, tecnologias) é gerenciado através do arquivo:
`src/scripts/content.ts`

Para atualizar o conteúdo, basta editar este arquivo. As alterações serão refletidas automaticamente.

**Exemplo de adição de projeto:**
```typescript
{
  id: "novo-projeto",
  name: "Novo Projeto",
  description: "Descrição do projeto.",
  icon: "robot",
  href: "https://..."
}
```

## 🧪 Testes

Para executar os testes unitários:

```bash
npm run test
```

## ☁️ Deploy na Vercel

O projeto está otimizado para deploy na [Vercel](https://vercel.com).

1.  Crie uma conta na Vercel.
2.  Importe o repositório do GitHub.
3.  As configurações padrão do Next.js são detectadas automaticamente.
4.  Clique em **Deploy**.

### Analytics (Visitas)

O sistema de contagem de visitas (`src/app/api/visits`) utiliza armazenamento em memória para demonstração. Para produção, recomenda-se integrar com **Vercel KV** ou um banco de dados externo (Postgres, Supabase), alterando a lógica em `src/app/api/visits/route.ts`.

## 🎨 Personalização de Cores

As variáveis de cores globais estão definidas em `src/app/globals.css`.
Principais variáveis:
- `--primary`: Cor principal (Azul)
- `--background`: Cor de fundo (Preto/Cinza escuro)
- `--accent`: Cor de destaque

---

Desenvolvido com ❤️ por Felipe SB.
