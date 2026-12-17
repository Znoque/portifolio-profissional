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
	docker: { name: "Docker", icon: icon("docker.svg") },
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
	role: "Desenvolvedor de Software Java & Sistemas Corporativos",
	tagline:
		"Mais de 4 anos projetando e sustentando APIs robustas, integrações fiscais e financeiras críticas e rotinas assíncronas de alta confiabilidade com ecossistema Spring.",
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
}

export const experience: Experience[] = [
	{
		role: "Programador Java",
		company: "Quality Internet",
		period: "Out/2022 – Atual",
		current: true,
		summary:
			"Desenvolvimento e manutenção de sistemas corporativos com Java e ecossistema Spring, APIs REST, integrações com gateways de pagamento e serviços fiscais da SEFAZ, processamento assíncrono com JobRunr, otimização em PostgreSQL/MariaDB e testes automatizados (JUnit, Mockito, JaCoCo e Selenium).",
	},
	{
		role: "Auxiliar Técnico em Informática",
		company: "FLEM",
		period: "Nov/2019 – Set/2022",
		current: false,
		summary:
			"Suporte técnico em informática, manutenção de redes e impressoras, além de apoio à informatização de professores com minicursos internos e suporte a ferramentas de ensino remoto.",
	},
	{
		role: "Estagiário de TI",
		company: "SESI",
		period: "Ago/2017 – Dez/2018",
		current: false,
		summary:
			"Apoio à equipe de TI na resolução de inconsistências técnicas, gerenciamento de chamados, instalação e manutenção de softwares internos e suporte aos usuários.",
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
			tech.docker,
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
			tech.flutter,
			tech.jsf,
			tech.junit,
			tech.selenium,
			tech.mockitoJacoco,
		],
	},
];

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
		title: "Recompra",
		tags: [tech.java, tech.spring, tech.flutter, tech.postgresql, tech.docker],
		badge: "Em Desenvolvimento",
		loading: true,
	},
	{
		title: "Marcador",
		tags: [tech.java, tech.spring],
		badge: "Em Breve",
		loading: true,
	},
	{
		title: "Acervo",
		tags: [tech.java, tech.spring, tech.angular, tech.flutter],
		badge: "Em Breve",
		loading: true,
	},
];

// Repositórios públicos no GitLab / GitHub
export const repositories: Project[] = [
	{
		title: "Ecossistema & Estudos no GitLab",
		description:
			"Base principal de versionamento com laboratórios de arquitetura Java/Spring, testes automatizados (JUnit, Mockito), scripts SQL e provas de conceito.",
		url: "https://gitlab.com/users/Znoque/projects",
		tags: [tech.java, tech.spring, tech.junit, tech.postgresql],
	},
	{
		title: "Projetos Abertos no GitHub",
		description:
			"Perfil com meus repositórios públicos, incluindo o código deste portfólio, e espaço para futuros componentes compartilhados com a comunidade.",
		url: "https://github.com/Znoque?tab=repositories",
		tags: [tech.git, tech.astro, tech.typescript, tech.githubActions],
	},
];
