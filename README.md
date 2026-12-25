# Site da LMF PUC-Rio

Site: https://lmfpucrio.com

## Como atualizar

**Pelo painel (mais fácil):** https://app.pagescms.org/github/jotappdro/site-lmf/main

**Manualmente, pelo GitHub:** abra o arquivo, clique no lápis, faça a mudança e clique em "Commit changes". O site atualiza em alguns minutos.

| O que mudar | Adicionar | Mudar o que já existe |
|---|---|---|
| Artigos | [Artigos.tsx](src/pages/Artigos.tsx) | [artigos](src/content/artigos) |
| Equipe | [Equipe.tsx](src/pages/Equipe.tsx) | [equipe](src/content/equipe) |
| Alumni | [Alumni.tsx](src/pages/Alumni.tsx) | [alumni](src/content/alumni) |
| Página inicial | | [inicio.json](src/content/inicio.json) |
| SMF | | [smf.json](src/content/smf.json) |
| Competições | | [competicoes.json](src/content/competicoes.json) |
| Projetos | | [projetos.json](src/content/projetos.json) |
| LMF Cast | | [lmf-cast.json](src/content/lmf-cast.json) |
| LMF Journal | | [lmf-journal.json](src/content/lmf-journal.json) |
| Rodapé, redes e topo das páginas | | [geral.json](src/content/geral.json) |

PDFs ficam em [public/pdfs](public/pdfs). Capas e fotos enviadas manualmente ficam em [public/lovable-uploads](public/lovable-uploads).

O que for adicionado manualmente em Artigos.tsx, Equipe.tsx ou Alumni.tsx aparece no site, mas não na lista do painel.

---

# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/2fb3f63a-e90a-4936-b5f0-f4b876adea46

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/2fb3f63a-e90a-4936-b5f0-f4b876adea46) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/2fb3f63a-e90a-4936-b5f0-f4b876adea46) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)
