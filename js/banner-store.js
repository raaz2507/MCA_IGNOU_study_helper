const STORAGE_KEY = "mca-study-helper-banners-v1";

const DEFAULT_BANNERS = [
	{
		id: "exam-preparation",
		title: "Prepare Smarter for Your MCA Exams",
		description: "Open previous-year papers, important questions and study material from one place.",
		category: "Exam",
		image: "img/banner-exam.svg",
		buttonText: "Explore Resources",
		buttonUrl: "#semesterContainer",
		startDate: "",
		endDate: "",
		priority: 1,
		active: true
	},
	{
		id: "datesheet-update",
		title: "Date Sheet & Exam Updates",
		description: "Publish important exam schedules and deadline announcements here.",
		category: "Date Sheet",
		image: "img/banner-datesheet.svg",
		buttonText: "View Notice",
		buttonUrl: "#semesterContainer",
		startDate: "",
		endDate: "",
		priority: 2,
		active: true
	},
	{
		id: "permission-notice",
		title: "Permissions and Important Notices",
		description: "Keep students informed about hall tickets, permissions and university instructions.",
		category: "Permission",
		image: "img/banner-permission.svg",
		buttonText: "Read Updates",
		buttonUrl: "#semesterContainer",
		startDate: "",
		endDate: "",
		priority: 3,
		active: true
	}
];

export function createBannerId() {
	if (crypto.randomUUID) return crypto.randomUUID();
	return `banner-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function normalizeBanner(item) {
	return {
		id: String(item.id || createBannerId()),
		title: String(item.title || "").trim(),
		description: String(item.description || "").trim(),
		category: String(item.category || "General").trim(),
		image: String(item.image || "").trim(),
		buttonText: String(item.buttonText || "").trim(),
		buttonUrl: String(item.buttonUrl || "").trim(),
		startDate: String(item.startDate || ""),
		endDate: String(item.endDate || ""),
		priority: Number.isFinite(Number(item.priority)) ? Number(item.priority) : 0,
		active: item.active !== false
	};
}

export function getBanners() {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
		if (Array.isArray(saved)) return saved.map(normalizeBanner);
	} catch {
		// Invalid browser data falls back to the starter banners.
	}
	return DEFAULT_BANNERS.map(normalizeBanner);
}

export function saveBanners(banners) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(banners.map(normalizeBanner)));
}

export function getVisibleBanners(now = new Date()) {
	const today = [
		now.getFullYear(),
		String(now.getMonth() + 1).padStart(2, "0"),
		String(now.getDate()).padStart(2, "0")
	].join("-");
	return getBanners()
		.filter((banner) => {
			if (!banner.active) return false;
			if (banner.startDate && banner.startDate > today) return false;
			if (banner.endDate && banner.endDate < today) return false;
			return true;
		})
		.sort((a, b) => a.priority - b.priority);
}
