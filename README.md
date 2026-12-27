# Portfólio Profissional — Enoque Teixeira Barbosa

[![Site](https://img.shields.io/badge/Site-znoque.com.br-10B981?style=for-the-badge&logo=cloudflarepages&logoColor=white)](https://znoque.com.br)
[![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

Código-fonte do meu portfólio pessoal e currículo interativo, disponível em **[znoque.com.br](https://znoque.com.br)**. O projeto foi construído com **Astro** (SSG) e **Tailwind CSS**, com foco em performance, clareza visual e apresentação da minha atuação em desenvolvimento backend **Java/Spring**, sistemas corporativos e projetos em andamento.

---

## 🖥️ Prévia

<table>
  <thead>
    <tr>
      <th align="center">Tema Escuro (Desktop)</th>
      <th align="center">Tema Claro (Desktop)</th>
      <th align="center">Responsivo (Mobile)</th>
      <th align="center">Página 404</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td align="center" valign="top">
        <img src=".github/assets/preview-dark.png" alt="Prévia do portfólio no tema escuro (Desktop)" width="250" />
      </td>
      <td align="center" valign="top">
        <img src=".github/assets/preview-light.png" alt="Prévia do portfólio no tema claro (Desktop)" width="250" />
      </td>
      <td align="center" valign="top">
        <img src=".github/assets/preview-mobile.png" alt="Prévia do portfólio em dispositivo móvel" width="180" />
      </td>
      <td align="center" valign="top">
        <img src=".github/assets/preview-404.png" alt="Prévia da página 404 personalizada" width="250" />
      </td>
    </tr>
  </tbody>
</table>

> Clique em qualquer imagem para visualizá-la em tamanho completo no GitHub.

---

## 🎯 Sobre o Projeto

* **Identidade & Posicionamento:** Apresentação profissional de **Enoque Teixeira Barbosa** — Desenvolvedor de Software Java & Sistemas Corporativos (Vitória da Conquista - BA, Brasil), com mais de 4 anos de experiência no ecossistema Spring, integrações financeiras e fiscais (SEFAZ), processamento assíncrono com JobRunr e bancos PostgreSQL/MariaDB.
* **Arquitetura leve:** Site estático gerado com Astro e interatividade construída apenas com JavaScript vanilla e CSS nativo, sem frameworks pesados no cliente.
* **Tema Claro & Escuro:** Alternância instantânea entre tema claro (*off-white* `#FAF8F5` / `#FFFDF9`) e tema escuro (`zinc-950`), com persistência em `localStorage` e script inline anti-*flicker* no `<head>`.

---

## ✨ Funcionalidades

* **Cabeçalho & Contato Rápido:**
  * Indicador de localização e disponibilidade (*Vitória da Conquista, BA*).
  * Foto de perfil com modal/lightbox centralizado para ampliação (fechamento por botão, clique externo ou tecla `Esc`).
  * Links diretos para **LinkedIn**, **GitLab**, **GitHub**, download do **Currículo em PDF** e botão **Copiar E-mail** (`contato@znoque.com.br`) com feedback visual.
* **Sobre & Experiência (`#experiencia`):**
  * Resumo profissional voltado a arquitetura backend, qualidade de código e sistemas corporativos de missão crítica.
  * Linha do tempo vertical com histórico profissional (**Quality Internet**, **FLEM** e **SESI**), com destaque para o cargo atual e resumo expansível ao passar o mouse (desktop) ou tocar no card (mobile).
* **Stack Técnica:**
  * Grupos de **Stack & Ferramentas** (*Backend & Integrações*, *Dados & Infraestrutura* e *Frontend & Qualidade*) com ícones do Devicon (`v2.18.0`) e SVGs próprios hospedados localmente em `src/assets/icons/` (coloridos por padrão em dispositivos touch e com destaque no *hover* no desktop).
* **Como uso IA (`#ia`):**
  * Uso de inteligência artificial em projetos pessoais e estudos: planejamento, orquestração de agentes, testes, documentação e revisão.
* **Carrossel de Projetos (`#projetos`):**
  * Carrossel *center-focus* responsivo com `scroll-snap`, suporte a arraste com mouse/toque, navegação por teclado (`ArrowLeft` / `ArrowRight`) e indicadores em pílula.
  * Exibição de estágio por badges visuais: **Em Produção** (*Portfólio*) e **Em Desenvolvimento** (*Recompra* e *Zlink*).
* **Código & Repositórios:**
  * Seção dedicada com acesso direto aos projetos públicos no **GitLab** e repositórios no **GitHub**.
* **Segurança & Navegação:**
  * Cabeçalhos HTTP de segurança configurados em `public/_headers` (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` e `Permissions-Policy`).
  * Botão flutuante **Voltar ao topo** exibido conforme a rolagem da página.
* **Performance & SEO:**
  * Nenhuma requisição a domínios externos: fonte **Inter** auto-hospedada (com *preload*), ícones locais e foto de perfil otimizada em AVIF/WebP via `astro:assets`.
  * Meta tags **Open Graph** e **Twitter Card** com imagem de prévia (`public/og-image.jpg`) e URL canônica.
  * `sitemap` gerado no build (`@astrojs/sitemap`), `robots.txt` e página 404 própria.
  * Animações desativadas para quem usa `prefers-reduced-motion`.

---

## 🛠️ Tecnologias Utilizadas

* **[Astro](https://astro.build/)** (`^7.5.2`) — Geração de site estático (SSG)
* **[Tailwind CSS](https://tailwindcss.com/)** (`^4.3.5`) & **`@tailwindcss/vite`** — Estilização e tema claro/escuro
* **JavaScript (Vanilla) & TypeScript** (`astro/tsconfigs/strict`) — Interatividade do carrossel, modal, tema e área de transferência
* **[Fontsource](https://fontsource.org/)** (`@fontsource-variable/inter`) — Fonte Inter variável auto-hospedada
* **[Cloudflare Pages](https://pages.cloudflare.com/)** — Hospedagem, CDN e cabeçalhos HTTP via `public/_headers`
* **GitHub Actions** — CI com `astro check` e build a cada push/PR na `main`

---

## 📁 Estrutura do Projeto

```text
├── .github/
│   ├── assets/                     # Screenshots usadas na documentação do repositório
│   └── workflows/ci.yml            # CI: astro check + build
├── public/
│   ├── _headers                    # Cabeçalhos HTTP de segurança para Cloudflare Pages
│   ├── curriculo-enoque.pdf        # Currículo em PDF para download direto
│   ├── favicon.svg                 # Ícone do site
│   ├── og-image.jpg                # Imagem de prévia para redes sociais (1200×630)
│   └── robots.txt                  # Regras para buscadores e endereço do sitemap
├── src/
│   ├── assets/
│   │   ├── avatar.jpg              # Foto de perfil (otimizada no build para AVIF/WebP)
│   │   └── icons/                  # Ícones de tecnologias (Devicon + SVGs próprios)
│   ├── components/
│   │   ├── Hero.astro              # Cabeçalho: localização, avatar, nome e links de contato
│   │   ├── ProfileAvatar.astro     # Foto de perfil com modal de ampliação
│   │   ├── ThemeToggle.astro       # Alternância de tema claro/escuro
│   │   ├── SectionHeader.astro     # Título padrão das seções
│   │   ├── ExperienceTimeline.astro # Linha do tempo de experiência
│   │   ├── TechStack.astro         # Grupos de stack e ferramentas
│   │   ├── AiWorkflow.astro        # Como a IA é usada em projetos pessoais e estudos
│   │   ├── ProjectsCarousel.astro  # Carrossel de aplicações
│   │   ├── ProjectCard.astro       # Card reutilizável de projetos e repositórios
│   │   ├── AccentPicker.astro      # Seletor de cor de destaque (8 paletas)
│   │   ├── AccessibilityMenu.astro # Menu de acessibilidade (fonte, contraste, movimento)
│   │   ├── SectionNav.astro        # Régua lateral de navegação entre seções
│   │   └── BackToTop.astro         # Botão flutuante "voltar ao topo"
│   ├── data/
│   │   └── portfolio.ts            # Conteúdo: perfil, experiência, stack, projetos e repositórios
│   ├── layouts/
│   │   └── Layout.astro            # Estrutura HTML base, SEO, fonte Inter e script anti-flicker
│   ├── pages/
│   │   ├── 404.astro               # Página de erro para endereços inexistentes
│   │   └── index.astro             # Página principal (composição das seções)
│   └── styles/
│       └── global.css              # Tailwind CSS, fonte do tema, @custom-variant dark e utilitários
├── astro.config.mjs          # Configuração do Astro com plugin Tailwind Vite
├── package.json              # Dependências e scripts NPM
└── tsconfig.json             # Configuração TypeScript estrita do Astro
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos

* **Node.js** `>= 22.23.4` (definido em `package.json`)
* **npm**

### Comandos

```bash
# Clonar o repositório
git clone https://github.com/Znoque/portifolio-profissional.git
cd portifolio-profissional

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento (http://localhost:4321)
npm run dev

# Gerar build de produção na pasta dist/
npm run build

# Visualizar o build de produção localmente
npm run preview
```

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor local de desenvolvimento em `localhost:4321` |
| `npm run build` | Gera os arquivos estáticos de produção em `./dist/` |
| `npm run preview` | Serve localmente o build gerado em `./dist/` |
| `npm run check` | Verifica tipos e diagnósticos dos arquivos `.astro` e `.ts` |
| `npm run astro ...` | Executa comandos da CLI do Astro (`astro check`, `astro add`, etc.) |

---

## ☁️ Deploy

O deploy é feito no **Cloudflare Pages** com as seguintes configurações:

* **Build command:** `npm run build`
* **Build output directory:** `dist`
* **Domínio:** `znoque.com.br`

---

## 👋 Autor

**Enoque Teixeira Barbosa**  
📌 Vitória da Conquista - BA, Brasil

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/enoque-teixeira-barbosa/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Znoque)
[![GitLab](https://img.shields.io/badge/GitLab-FC6D26?style=for-the-badge&logo=gitlab&logoColor=white)](https://gitlab.com/Znoque)
[![E-mail](https://img.shields.io/badge/Email-contato%40znoque.com.br-0EA5E9?style=for-the-badge&logo=maildotru&logoColor=white)](mailto:contato@znoque.com.br)
