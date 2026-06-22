const SESSION_KEY = "mca-study-helper-session";

export const ROLE_LEVELS = Object.freeze({
	user: 1,
	editor: 2,
	admin: 3
});

export class UserAccount {
	constructor(username, password, role, displayName) {
		this.username = username;
		this.password = password;
		this.role = role;
		this.displayName = displayName;
	}
}

export class AuthService {
	constructor() {
		this.accounts = [
			new UserAccount("admin", "admin123", "admin", "Administrator"),
			new UserAccount("editor", "editor123", "editor", "Content Editor"),
			new UserAccount("user", "user123", "user", "Student User")
		];
	}

	login(username, password) {
		const normalizedUsername = String(username || "").trim().toLowerCase();
		const account = this.accounts.find(
			(item) =>
				item.username === normalizedUsername && item.password === password
		);

		if (!account) return null;

		const session = {
			username: account.username,
			role: account.role,
			displayName: account.displayName,
			loggedInAt: new Date().toISOString()
		};

		sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
		return session;
	}

	logout() {
		sessionStorage.removeItem(SESSION_KEY);
	}

	getSession() {
		try {
			const session = JSON.parse(sessionStorage.getItem(SESSION_KEY));
			return session && ROLE_LEVELS[session.role] ? session : null;
		} catch {
			this.logout();
			return null;
		}
	}
}

export class AccessController {
	constructor(authService = new AuthService()) {
		this.authService = authService;
	}

	protectPage(allowedRoles) {
		const session = this.authService.getSession();

		if (!session) {
			this.redirectToLogin();
			return;
		}

		if (!allowedRoles.includes(session.role)) {
			window.location.replace("access-denied.html");
			return;
		}

		document.body.classList.remove("auth-pending");
		this.renderSession(session);
		this.bindLogout();
		this.applyRoleVisibility(session.role);
	}

	redirectToLogin() {
		const page = `${window.location.pathname.split("/").pop()}${window.location.search}`;
		const params = new URLSearchParams({ return: page });
		window.location.replace(`login.html?${params.toString()}`);
	}

	renderSession(session) {
		document.querySelectorAll("[data-user-name]").forEach((element) => {
			element.textContent = session.displayName;
		});
		document.querySelectorAll("[data-user-role]").forEach((element) => {
			element.textContent = session.role;
		});
	}

	bindLogout() {
		document.querySelectorAll("[data-logout]").forEach((button) => {
			button.addEventListener("click", () => {
				this.authService.logout();
				window.location.replace("login.html");
			});
		});
	}

	applyRoleVisibility(role) {
		document.querySelectorAll("[data-visible-for]").forEach((element) => {
			const roles = element.dataset.visibleFor.split(",").map((item) => item.trim());
			element.hidden = !roles.includes(role);
		});
	}
}
