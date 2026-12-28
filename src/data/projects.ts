// Project data configuration file
// Used to manage data for the project display page

export interface Project {
	id: string;
	title: string;
	description: string;
	image: string;
	category: "scm" | "mobile" | "other";
	techStack: string[];
	status: "completed" | "in-progress" | "planned";
	liveDemo?: string;
	sourceCode?: string;
	downloadUrl?: string;
	startDate: string;
	endDate?: string;
	featured?: boolean;
	tags?: string[];
	visitUrl?: string; // 外部项目链接
	internalPage?: string; // 站内介绍页（优先于 visitUrl）
	showInCategory?: boolean; // 是否出现在页面下方的分类列表里（默认 true）
}

export const projectsData: Project[] = [
	{
		id: "server-core-manager",
		title: "Server Core Manager",
		description:
			"在 Windows Server Core 上补齐图形组件、装工具与运行时、部署数据库，并管理程序与排障。",
		image: "",
		category: "scm",
		techStack: [
			"PowerShell",
			"WinForms",
			"DISM",
			"WinRM",
			"Windows Admin Center",
		],
		status: "completed",
		sourceCode: "https://github.com/Server-Core-Mananger/Server-core-manager",
		downloadUrl:
			"https://gitee.com/orangearc655743/server-core-manager/releases",
		startDate: "2026-09-01",
		endDate: "2026-09-19",
		featured: true,
		showInCategory: false,
		tags: ["Windows Server", "Server Core", "开源", "GPL-3.0"],
	},
	{
		id: "scm-panel",
		title: "ScmPanel",
		description:
			"独立的 Server Core 运维网页面板：17 个页面，含 1 秒实时性能曲线、服务、进程、文件、防火墙与 PowerShell 控制台。",
		image: "",
		category: "scm",
		techStack: ["PowerShell 5.1", "Pode", "React", "Astryx", "Web"],
		status: "completed",
		sourceCode: "https://github.com/Server-Core-Mananger/ScmPanel",
		internalPage: "/projects/scm-panel/",
		startDate: "2026-12-19",
		featured: false,
		tags: ["Windows Server Core", "Web 面板", "运维", "开源", "GPL-3.0"],
	},
	{
		id: "scterm",
		title: "scterm",
		description:
			"Server Core 终端多路复用工具：标签页、分屏、64 套配色与回看搜索，零依赖单文件。",
		image: "",
		category: "scm",
		techStack: ["Rust", "Win32 API", "ConPTY", "VT", "PowerShell"],
		status: "in-progress",
		sourceCode:
			"https://github.com/Server-Core-Mananger/scterm",
		downloadUrl:
			"https://github.com/Server-Core-Mananger/Server-core-manager/releases/tag/scterm-v2.0.0",
		internalPage: "/projects/scterm/",
		startDate: "2026-10-31",
		featured: false,
		tags: ["Windows Server Core", "终端", "TUI", "Rust", "GPL-3.0"],
	},
	{
		id: "scm-top",
		title: "scm-top",
		description:
			"零依赖的终端监控：每核心 CPU、内存、磁盘与高占用进程，纯 PowerShell 脚本离线可用。",
		image: "",
		category: "scm",
		techStack: ["PowerShell 5.1", "Get-Counter", "CIM"],
		status: "completed",
		sourceCode:
			"https://github.com/Server-Core-Mananger/TuiMonitor",
		downloadUrl:
			"https://github.com/Server-Core-Mananger/Server-core-manager/releases/tag/scm-top-v2.0.0",
		internalPage: "/projects/scm-top/",
		startDate: "2026-10-01",
		endDate: "2026-11-01",
		featured: false,
		tags: ["Windows Server Core", "监控", "TUI", "PowerShell", "GPL-3.0"],
	},
	{
		id: "textm",
		title: "Textm",
		description:
			"Server Core 可用的终端/图形双模式编辑器：单文件 exe，支持多光标、工程搜索、Word/Excel、LSP 与插件。",
		image: "",
		category: "scm",
		techStack: ["Rust", "Win32 API", "LSP", "DAP", "Boa JS"],
		status: "completed",
		sourceCode:
			"https://github.com/Server-Core-Mananger/Textm",
		downloadUrl:
			"https://github.com/Server-Core-Mananger/Server-core-manager/releases/tag/textm-v2.1.0",
		internalPage: "/projects/textm/",
		startDate: "2026-10-01",
		endDate: "2026-11-21",
		featured: false,
		tags: ["Windows Server Core", "编辑器", "TUI", "Rust", "GPL-3.0"],
	},
];

// Get project statistics
export const getProjectStats = () => {
	const total = projectsData.length;
	const completed = projectsData.filter((p) => p.status === "completed").length;
	const inProgress = projectsData.filter(
		(p) => p.status === "in-progress",
	).length;
	const planned = projectsData.filter((p) => p.status === "planned").length;

	return {
		total,
		byStatus: {
			completed,
			inProgress,
			planned,
		},
	};
};

// Get projects by category
export const getProjectsByCategory = (category?: string) => {
	const list = projectsData.filter((p) => p.showInCategory !== false);
	if (!category || category === "all") {
		return list;
	}
	return list.filter((p) => p.category === category);
};

// Get featured projects
export const getFeaturedProjects = () => {
	return projectsData.filter((p) => p.featured);
};

// Get all tech stacks
export const getAllTechStack = () => {
	const techSet = new Set<string>();
	projectsData.forEach((project) => {
		project.techStack.forEach((tech) => {
			techSet.add(tech);
		});
	});
	return Array.from(techSet).sort();
};
