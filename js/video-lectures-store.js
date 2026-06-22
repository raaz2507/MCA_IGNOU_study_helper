const STORAGE_KEY = "mca-study-helper-video-lectures-v1";

export function createLectureId() {
	if (crypto.randomUUID) return crypto.randomUUID();
	return `lecture-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function youtubeId(url) {
	const value = String(url || "").trim();
	const match = value.match(
		/(?:youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/
	);
	return match?.[1] || "";
}

export function normalizeLecture(item) {
	return {
		id: String(item.id || createLectureId()),
		subject: String(item.subject || "").trim().toUpperCase(),
		title: String(item.title || "").trim(),
		unit: String(item.unit || "").trim(),
		description: String(item.description || "").trim(),
		url: String(item.url || "").trim(),
		teacher: String(item.teacher || "").trim(),
		language: String(item.language || "Hindi").trim(),
		order: Number.isFinite(Number(item.order)) ? Number(item.order) : 0,
		active: item.active !== false
	};
}

export function getLectures() {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
		if (Array.isArray(saved)) return saved.map(normalizeLecture);
	} catch {
		// Invalid saved data falls back to an empty lecture list.
	}
	return [];
}

export function saveLectures(lectures) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(lectures.map(normalizeLecture)));
}

export function getPublishedLectures(subject = "") {
	const normalizedSubject = String(subject || "").trim().toUpperCase();
	return getLectures()
		.filter((lecture) => lecture.active)
		.filter((lecture) => !normalizedSubject || lecture.subject === normalizedSubject)
		.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}
