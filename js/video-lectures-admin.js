import { AuthService } from "./auth.js";
import {
	createLectureId,
	getLectures,
	normalizeLecture,
	saveLectures,
	youtubeId
} from "./video-lectures-store.js";

const form = document.getElementById("lectureForm");
const list = document.getElementById("lectureAdminList");
const message = document.getElementById("lectureMessage");
const cancelButton = document.getElementById("cancelLectureEdit");
const subjectSelect = document.getElementById("lectureSubject");
const session = new AuthService().getSession();
const canDelete = session?.role === "admin";
let lectures = getLectures();

function field(id) {
	return document.getElementById(id);
}

function showMessage(text, type = "") {
	message.textContent = text;
	message.className = `contributor-message ${type}`.trim();
}

function populateSubjects() {
	const semesters = window.MCA_RESOURCE_CATALOG?.semesters || [];
	semesters.forEach((semester) => {
		const group = document.createElement("optgroup");
		group.label = `Semester ${semester.number}`;
		semester.subjects.forEach((subject) => {
			const option = document.createElement("option");
			option.value = subject.code;
			option.textContent = `${subject.code} — ${subject.name}`;
			group.append(option);
		});
		subjectSelect.append(group);
	});
}

function readForm() {
	const lecture = normalizeLecture({
		id: field("lectureId").value || createLectureId(),
		subject: subjectSelect.value,
		title: field("lectureTitle").value,
		unit: field("lectureUnit").value,
		description: field("lectureDescription").value,
		url: field("lectureUrl").value,
		teacher: field("lectureTeacher").value,
		language: field("lectureLanguage").value,
		order: field("lectureOrder").value,
		active: field("lectureActive").checked
	});
	if (!/^https?:\/\//i.test(lecture.url)) {
		throw new Error("Please enter a complete http:// or https:// video URL.");
	}
	return lecture;
}

function resetForm() {
	form.reset();
	field("lectureId").value = "";
	field("lectureOrder").value = String(lectures.length + 1);
	field("lectureActive").checked = true;
	cancelButton.hidden = true;
	showMessage("");
}

function editLecture(lecture) {
	field("lectureId").value = lecture.id;
	subjectSelect.value = lecture.subject;
	field("lectureTitle").value = lecture.title;
	field("lectureUnit").value = lecture.unit;
	field("lectureDescription").value = lecture.description;
	field("lectureUrl").value = lecture.url;
	field("lectureTeacher").value = lecture.teacher;
	field("lectureLanguage").value = lecture.language;
	field("lectureOrder").value = lecture.order;
	field("lectureActive").checked = lecture.active;
	cancelButton.hidden = false;
	form.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderList() {
	list.replaceChildren();
	const sorted = lectures
		.slice()
		.sort((a, b) => a.subject.localeCompare(b.subject) || a.order - b.order);

	if (!sorted.length) {
		const empty = document.createElement("p");
		empty.className = "contributors-empty";
		empty.textContent = "No video lectures added yet.";
		list.append(empty);
		return;
	}

	sorted.forEach((lecture) => {
		const item = document.createElement("article");
		item.className = "lecture-admin-item";

		const videoId = youtubeId(lecture.url);
		const thumbnail = document.createElement("div");
		thumbnail.className = "lecture-admin-thumbnail";
		if (videoId) {
			const image = document.createElement("img");
			image.src = `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
			image.alt = "";
			thumbnail.append(image);
		} else {
			thumbnail.textContent = "▶";
		}

		const content = document.createElement("div");
		content.className = "banner-admin-content";
		const heading = document.createElement("strong");
		heading.textContent = lecture.title;
		const details = document.createElement("p");
		details.textContent = `${lecture.subject} · ${lecture.language} · ${lecture.active ? "Published" : "Draft"} · Order ${lecture.order}`;
		content.append(heading, details);

		const actions = document.createElement("div");
		actions.className = "contributor-admin-actions";
		const edit = document.createElement("button");
		edit.type = "button";
		edit.textContent = "Edit";
		edit.addEventListener("click", () => editLecture(lecture));
		actions.append(edit);

		if (canDelete) {
			const remove = document.createElement("button");
			remove.type = "button";
			remove.className = "danger-button";
			remove.textContent = "Delete";
			remove.addEventListener("click", () => {
				if (!window.confirm(`Delete lecture "${lecture.title}"?`)) return;
				lectures = lectures.filter((itemLecture) => itemLecture.id !== lecture.id);
				saveLectures(lectures);
				renderList();
				if (field("lectureId").value === lecture.id) resetForm();
			});
			actions.append(remove);
		}

		item.append(thumbnail, content, actions);
		list.append(item);
	});
}

cancelButton.addEventListener("click", resetForm);
form.addEventListener("submit", (event) => {
	event.preventDefault();
	try {
		const lecture = readForm();
		const existingIndex = lectures.findIndex((item) => item.id === lecture.id);
		if (existingIndex >= 0) lectures[existingIndex] = lecture;
		else lectures.push(lecture);
		saveLectures(lectures);
		renderList();
		resetForm();
		showMessage("Video lecture saved successfully.", "success");
	} catch (error) {
		showMessage(error.message, "error");
	}
});

populateSubjects();
field("lectureOrder").value = String(lectures.length + 1);
renderList();
