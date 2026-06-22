const STORAGE_KEY = "mca-study-helper-contributors-v1";

const DEFAULT_CONTRIBUTORS = [
	{
		id: "rajaanha",
		name: "Rajaanha",
		info: "Developer and maintainer of the MCA Study Helper.",
		avatar: "",
		contributions: [
			"Designed and developed the study helper",
			"Organized semester-wise study resources"
		]
	}
];

function createId() {
	if (crypto.randomUUID) return crypto.randomUUID();
	return `contributor-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalizeContributor(item) {
	return {
		id: String(item.id || createId()),
		name: String(item.name || "").trim(),
		info: String(item.info || "").trim(),
		avatar: String(item.avatar || ""),
		contributions: Array.isArray(item.contributions)
			? item.contributions.map((entry) => String(entry).trim()).filter(Boolean)
			: []
	};
}

export { createId };

export function getContributors() {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
		if (Array.isArray(saved)) return saved.map(normalizeContributor);
	} catch {
		// Invalid saved data falls back to the default contributor list.
	}
	return DEFAULT_CONTRIBUTORS.map(normalizeContributor);
}

export function saveContributors(contributors) {
	localStorage.setItem(
		STORAGE_KEY,
		JSON.stringify(contributors.map(normalizeContributor))
	);
}

export function contributorInitials(name) {
	return String(name || "?")
		.trim()
		.split(/\s+/)
		.slice(0, 2)
		.map((part) => part[0]?.toUpperCase() || "")
		.join("") || "?";
}
