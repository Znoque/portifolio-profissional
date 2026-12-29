import type { ImageMetadata } from "astro";

// Ícones locais (Devicon v2.18.0 otimizados com SVGO + ícones próprios em src/assets/icons)
const iconFiles = import.meta.glob<{ default: ImageMetadata }>(
	"../assets/icons/*.{svg,webp}",
	{ eager: true },
);

const icon = (file: string): string => {
	const mod = iconFiles[`../assets/icons/${file}`];
	if (!mod) throw new Error(`Ícone não encontrado: src/assets/icons/${file}`);
	return mod.default.src;
};

export interface Tech {
	name: string;
	icon: string;
}

export const tech = {
	java: { name: "Java", icon: icon("java.svg") },
	spring: { name: "Spring Boot", icon: icon("spring.svg") },
	hibernate: { name: "Hibernate / JPA", icon: icon("hibernate.svg") },
	nodejs: { name: "Node.js", icon: icon("nodejs.svg") },
	restSoap: { name: "REST & SOAP", icon: icon("api.svg") },
	swagger: { name: "Swagger / OpenAPI", icon: icon("swagger.svg") },
	jobrunr: { name: "JobRunr", icon: icon("job.svg") },
	postgresql: { name: "PostgreSQL", icon: icon("postgresql.svg") },
	mariadb: { name: "MariaDB", icon: icon("mariadb.svg") },
	mongodb: { name: "MongoDB", icon: icon("mongodb.svg") },
	docker: { name: "Docker", icon: icon("docker.svg") },
	caddy: { name: "Caddy", icon: icon("caddy.svg") },
	linux: { name: "Linux", icon: icon("linux.webp") },
	git: { name: "Git", icon: icon("git.svg") },
	cloudflare: { name: "Cloudflare", icon: icon("cloudflare.svg") },
	xmlSefaz: { name: "XML / SEFAZ", icon: icon("xml.svg") },
	typescript: { name: "TypeScript", icon: icon("typescript.svg") },
	angular: { name: "Angular", icon: icon("angular.svg") },
	flutter: { name: "Flutter", icon: icon("flutter.svg") },
	jsf: { name: "JSF / PrimeFaces", icon: icon("ui.svg") },
	junit: { name: "JUnit", icon: icon("junit.svg") },
	selenium: { name: "Selenium", icon: icon("selenium.svg") },
	astro: { name: "Astro", icon: icon("astro.svg") },
	tailwind: { name: "Tailwind CSS", icon: icon("tailwindcss.svg") },
	githubActions: { name: "GitHub Actions", icon: icon("githubactions.svg") },
	mockitoJacoco: { name: "Mockito & JaCoCo", icon: icon("shield.svg") },
} satisfies Record<string, Tech>;

export const profile = {
	name: "Enoque Teixeira Barbosa",
	role: "Desenvolvedor de Software · Sistemas Corporativos",
	tagline:
		"Mais de 4 anos desenvolvendo e evoluindo sistemas corporativos, de APIs e bancos de dados a integrações entre sistemas, principalmente com Java e Spring. Pós-graduando em Segurança da Informação e em Direito Digital, com foco em software seguro e confiável.",
	// Versão curta para buscadores e redes sociais (até ~155 caracteres)
	seoDescription:
		"Desenvolvedor de software com mais de 4 anos em sistemas corporativos, APIs e integrações com Java e Spring, com foco em segurança da informação.",
	location: "Vitória da Conquista, BA",
	availability: "Disponível para projetos e oportunidades",
	email: "contato@znoque.com.br",
	linkedin: "https://www.linkedin.com/in/enoque-teixeira-barbosa/",
	gitlab: "https://gitlab.com/Znoque",
	github: "https://github.com/Znoque",
	resumeUrl: "/curriculo-enoque.pdf",
};

export interface Experience {
	role: string;
	company: string;
	period: string;
	current: boolean;
	summary: string;
	highlights: { area: string; text: string }[];
}

export const experience: Experience[] = [
	{
		role: "Programador Java",
		company: "Quality Internet",
		period: "Out/2022 – Atual",
		current: true,
		summary:
			"Desenvolvimento e evolução de sistemas corporativos com Java e Spring, da concepção à produção.",
		highlights: [
			{
				area: "Requisitos & Produto",
				text: "Alinhamento com liderança e operadores do sistema para mapear necessidades e entregar melhorias práticas.",
			},
			{
				area: "Backend & Integrações",
				text: "APIs REST, gateways de pagamento, serviços fiscais eletrônicos e rotinas assíncronas com JobRunr.",
			},
			{
				area: "Dados & Qualidade",
				text: "Modelagem e otimização em bancos relacionais, com testes automatizados em JUnit, Mockito e Selenium.",
			},
		],
	},
	{
		role: "Auxiliar Técnico em Informática",
		company: "FLEM",
		period: "Nov/2019 – Set/2022",
		current: false,
		summary:
			"Suporte técnico e apoio à informatização docente em ambiente escolar.",
		highlights: [
			{
				area: "Infraestrutura",
				text: "Manutenção de computadores, redes locais, impressoras e sistemas operacionais.",
			},
			{
				area: "Inovação & Ensino",
				text: "Implantação de votação digital escolar e apoio a ferramentas de ensino remoto.",
			},
			{
				area: "Capacitação",
				text: "Organização de minicursos internos para professores.",
			},
		],
	},
	{
		role: "Estagiário de TI",
		company: "SESI",
		period: "Ago/2017 – Dez/2018",
		current: false,
		summary:
			"Suporte de TI de níveis 1 e 2 e apoio operacional aos usuários internos.",
		highlights: [
			{
				area: "Atendimento",
				text: "Gerenciamento de chamados e diagnóstico de inconsistências técnicas.",
			},
			{
				area: "Sistemas & Dados",
				text: "Controle básico de permissões, alimentação de sistemas e consistência de dados.",
			},
			{
				area: "Equipamentos",
				text: "Formatação, instalação de softwares e manutenção básica.",
			},
		],
	},
];

export interface StackGroup {
	category: string;
	items: Tech[];
}

export const stack: StackGroup[] = [
	{
		category: "Backend & Integrações",
		items: [
			tech.java,
			tech.spring,
			tech.hibernate,
			tech.nodejs,
			tech.restSoap,
			tech.swagger,
			tech.jobrunr,
		],
	},
	{
		category: "Dados & Infraestrutura",
		items: [
			tech.postgresql,
			tech.mariadb,
			tech.mongodb,
			tech.docker,
			tech.caddy,
			tech.linux,
			tech.git,
			tech.cloudflare,
			tech.xmlSefaz,
		],
	},
	{
		category: "Frontend & Qualidade",
		items: [
			tech.typescript,
			tech.angular,
			tech.tailwind,
			tech.flutter,
			tech.jsf,
			tech.junit,
			tech.selenium,
			tech.mockitoJacoco,
		],
	},
];

export const aiWorkflow = {
	intro:
		"Utilizo inteligência artificial como acelerador de produtividade nos meus projetos pessoais e estudos, da concepção à publicação — sempre com revisão técnica, cuidado com segurança e decisão final sob minha responsabilidade.",
	uses: [
		{
			title: "Da ideia ao produto",
			description:
				"Estruturo ideias iniciais em especificações técnicas e roteiros claros de implementação, acelerando a validação e a entrega.",
		},
		{
			title: "Orquestração de agentes",
			description:
				"Configuro fluxos com múltiplos agentes em paralelo e skills reutilizáveis para padronizar tarefas e ganhar escala no desenvolvimento.",
		},
		{
			title: "Qualidade, testes e revisão",
			description:
				"Apoio a criação de testes unitários, documentação técnica, refatoração e revisão de código em busca de falhas e melhorias.",
		},
		{
			title: "Estudo contínuo",
			description:
				"Aprofundo temas da pós-graduação com estudos de caso, cenários práticos de segurança e prática de idiomas.",
		},
	],
	example:
		"Este próprio portfólio foi evoluído com o apoio do Claude Code e do Gemini, onde defini a arquitetura, priorizei melhorias, revisei cada alteração e validei a publicação final.",
	tools: ["Claude Code", "Google Antigravity", "Gemini", "ChatGPT"],
};

export interface Project {
	title: string;
	description?: string;
	url?: string;
	tags: Tech[];
	badge?: string;
	loading?: boolean;
}

// Aplicações no domínio znoque.com.br (sem descrição = ainda sigilosas)
export const applications: Project[] = [
	{
		title: "Portfólio",
		description:
			"Este site: página estática sem requisições a domínios externos, com política de segurança (CSP) restrita, navegação por teclado e verificação automática a cada publicação. Código aberto no GitHub.",
		url: "https://github.com/Znoque/portifolio-profissional",
		tags: [
			tech.astro,
			tech.typescript,
			tech.tailwind,
			tech.githubActions,
			tech.cloudflare,
		],
		badge: "Em Produção",
	},
	{
		title: "Zlink",
		tags: [tech.java, tech.spring, tech.angular, tech.tailwind, tech.mongodb],
		badge: "Em Desenvolvimento",
		loading: true,
	},
	{
		title: "Recompra",
		tags: [tech.java, tech.spring, tech.flutter, tech.postgresql, tech.docker],
		badge: "Em Desenvolvimento",
		loading: true,
	},
];

// Repositórios públicos no GitLab / GitHub
export const repositories: Project[] = [
	{
		title: "Estudos & Primeiros Projetos no GitLab",
		description:
			"Exercícios e projetos do período de formação, como bases em JSF e JPA/Hibernate e sistemas de locação de veículos. Um registro da minha evolução como desenvolvedor.",
		url: "https://gitlab.com/users/Znoque/projects",
		tags: [tech.java, tech.jsf, tech.hibernate, tech.git],
	},
	{
		title: "Projetos Abertos no GitHub",
		description:
			"Perfil com meus repositórios públicos, incluindo o código deste portfólio, e espaço para futuros componentes compartilhados com a comunidade.",
		url: "https://github.com/Znoque?tab=repositories",
		tags: [tech.git, tech.astro, tech.typescript, tech.githubActions],
	},
];
