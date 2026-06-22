import { AuthService, ROLE_LEVELS } from "./auth.js";

class LoginPage {
	constructor(authService = new AuthService()) {
		this.authService = authService;
		this.form = document.getElementById("loginForm");
		this.message = document.getElementById("loginMessage");
		this.passwordInput = document.getElementById("password");
		this.passwordToggle = document.getElementById("passwordToggle");
		this.initialize();
	}

	initialize() {
		if (!this.form) return;

		const session = this.authService.getSession();
		if (session) {
			this.redirectAfterLogin(session);
			return;
		}

		this.form.addEventListener("submit", (event) => this.handleSubmit(event));
		this.passwordToggle?.addEventListener("click", () => this.togglePassword());
	}

	togglePassword() {
		const willShow = this.passwordInput.type === "password";
		this.passwordInput.type = willShow ? "text" : "password";
		this.passwordToggle.setAttribute("aria-pressed", String(willShow));
		this.passwordToggle.setAttribute(
			"aria-label",
			willShow ? "Hide password" : "Show password"
		);
		this.passwordInput.focus({ preventScroll: true });
	}

	handleSubmit(event) {
		event.preventDefault();
		const formData = new FormData(this.form);
		const session = this.authService.login(
			formData.get("username"),
			formData.get("password")
		);

		if (!session) {
			this.showMessage("Invalid username or password.", "error");
			return;
		}

		this.redirectAfterLogin(session);
	}

	redirectAfterLogin(session) {
		const requestedPage = new URLSearchParams(window.location.search).get("return");

		if (requestedPage && /^[a-z0-9-]+\.html(?:\?[^#]*)?$/i.test(requestedPage)) {
			window.location.replace(requestedPage);
			return;
		}

		const destination =
			ROLE_LEVELS[session.role] >= ROLE_LEVELS.editor
				? "dashboard.html"
				: "index.html";
		window.location.replace(destination);
	}

	showMessage(text, type) {
		this.message.textContent = text;
		this.message.className = `login-message ${type}`;
	}
}

new LoginPage();
