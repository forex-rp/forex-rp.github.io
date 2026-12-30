const PROTOCOL = "https" + "://";
const HOST = "muj-dc-bot" + ".onrender.com";

const STATUS_URL = "https://muj-dc-bot.onrender.com/api/status.json";
const TEAM_URL = "https://muj-dc-bot.onrender.com/api/team.json";

const DISCORD_CLIENT_ID = "1566499241852018872";
const REDIRECT_URI = window.location.origin + window.location.pathname;
const DC_API = PROTOCOL + "discord.com";
const DC_CDN = PROTOCOL + "cdn." + "discordapp.com";

const DEFAULT_AVATAR = "";

function showPage(pageId, linkEl) {
    document.querySelectorAll('.page-section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    const target = document.getElementById(pageId);
    if (target) {
        target.classList.add('active');
    }
    if (linkEl) {
        linkEl.classList.add('active');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function filterRules(category, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.rule-block').forEach(block => {
        if (category === 'all' || block.dataset.cat === category) {
            block.style.display = 'block';
        } else {
            block.style.display = 'none';
        }
    });
}

async function loadStatus() {
    try {
        const res = await fetch(STATUS_URL);
        const data = await res.json();

        const statusEl = document.getElementById("server-status");
        const playersEl = document.getElementById("server-players");
        const dcEl = document.getElementById("discord-online");

        if (data.online) {
            statusEl.textContent = "🟢 Online";
            statusEl.style.color = "#22c55e";
            playersEl.textContent = `${data.players} / ${data.max}`;
        } else {
            statusEl.textContent = "🔴 Offline";
            statusEl.style.color = "#ef4444";
            playersEl.textContent = "0 / 48";
        }

        dcEl.textContent = data.dcOnline ?? 0;
    } catch (err) {
        console.error("Chyba při načítání stavu:", err);
    }
}

async function loadTeam() {
    const grid = document.getElementById("team-grid");
    try {
        const res = await fetch(TEAM_URL);
        const members = await res.json();

        if (!members || members.length === 0) {
            grid.innerHTML = "<p>Žádní členové A-Teamu nenalezeni.</p>";
            return;
        }

        grid.innerHTML = members.map(m => {
            const role = (m[0] || "Člen AT").replace(/^>>\s*/, "");
            const name = m[1] || "Neznámý";
            const tag = m[2] || "";
            const avatar = m[3] || DEFAULT_AVATAR;

            return `
                <div class="team-card">
                    <img src="${avatar}" alt="${name}" class="team-avatar" onerror="this.src='${DEFAULT_AVATAR}'">
                    <div class="team-name">${name}</div>
                    <div class="team-role">>> ${role}</div>
                    <div class="team-tag">${tag}</div>
                </div>
            `;
        }).join("");
    } catch (err) {
        grid.innerHTML = "<p>Nepodařilo se načíst A-Team.</p>";
        console.error("Chyba při načítání A-Teamu:", err);
    }
}

function copyF8() {
    const cmd = "connect 85.239.155.118:30120";
    navigator.clipboard.writeText(cmd);
    const badge = document.getElementById("f8-copied");
    badge.style.display = "inline";
    setTimeout(() => {
        badge.style.display = "none";
    }, 2000);
}

function loginWithDiscord() {
    const authUrl = DC_API + "/oauth2/authorize?client_id=" + DISCORD_CLIENT_ID +
        "&redirect_uri=" + encodeURIComponent(REDIRECT_URI) +
        "&response_type=token&scope=identify";
    window.location.href = authUrl;
}

function logoutDiscord() {
    localStorage.removeItem("dc_token");
    localStorage.removeItem("dc_user");
    renderAuth();
}

async function checkDiscordAuth() {
    const hash = window.location.hash;
    if (hash.includes("access_token=")) {
        const params = new URLSearchParams(hash.substring(1));
        const token = params.get("access_token");
        if (token) {
            localStorage.setItem("dc_token", token);
            history.replaceState(null, "", window.location.pathname);
        }
    }

    const savedToken = localStorage.getItem("dc_token");
    if (savedToken) {
        try {
            const res = await fetch(DC_API + "/api/users/@me", {
                headers: { Authorization: "Bearer " + savedToken }
            });
            if (res.ok) {
                const user = await res.json();
                localStorage.setItem("dc_user", JSON.stringify(user));
            } else {
                logoutDiscord();
                return;
            }
        } catch (e) {
            console.error("Chyba DC auth:", e);
        }
    }
    renderAuth();
}

function toggleUserDropdown() {
    const dd = document.getElementById("user-dropdown");
    if (dd) dd.classList.toggle("open");
}

document.addEventListener("click", (e) => {
    const wrap = document.querySelector(".user-menu-wrap");
    const dd = document.getElementById("user-dropdown");
    if (wrap && dd && !wrap.contains(e.target)) {
        dd.classList.remove("open");
    }
});

function formatPlaytime(totalMinutes) {
    const days = Math.floor(totalMinutes / 1440);
    const rem = totalMinutes % 1440;
    const hours = Math.floor(rem / 60);
    const mins = rem % 60;
    return `${days} dní, ${hours} hod, ${mins} min`;
}

async function openProfileModal() {
    const dd = document.getElementById("user-dropdown");
    if (dd) dd.classList.remove("open");

    const userJson = localStorage.getItem("dc_user");
    if (!userJson) return;

    const user = JSON.parse(userJson);
    const name = user.global_name || user.username;
    const avatarUrl = user.avatar
        ? `${DC_CDN}/avatars/${user.id}/${user.avatar}.png`
        : DEFAULT_AVATAR;

    document.getElementById("modal-avatar").src = avatarUrl;
    document.getElementById("modal-name").textContent = name;
    document.getElementById("modal-tag").textContent = "@" + user.username;
    document.getElementById("modal-dcid").textContent = user.id;
    document.getElementById("modal-playtime").textContent = "Načítám ze serveru...";
    document.getElementById("modal-joined").textContent = "Načítám...";
    document.getElementById("modal-roles").innerHTML = "-";

    document.getElementById("profile-modal").classList.add("open");

    try {
        const res = await fetch(`${PROTOCOL}${HOST}/api/user/${user.id}`);
        if (res.ok) {
            const info = await res.json();
            document.getElementById("modal-playtime").textContent = formatPlaytime(info.minutes || 0);
            document.getElementById("modal-joined").textContent = info.joined_at || "Nejsi na Discordu";
            if (info.roles && info.roles.length > 0) {
                document.getElementById("modal-roles").innerHTML = info.roles
                    .map(r => `<span class="role-pill">${r}</span>`)
                    .join("");
            } else {
                document.getElementById("modal-roles").textContent = "Žádné role";
            }
        } else {
            document.getElementById("modal-playtime").textContent = "0 dní, 0 hod, 0 min";
        }
    } catch (e) {
        document.getElementById("modal-playtime").textContent = "Bot se právě probouzí, zkus za chvíli";
    }
}

function closeProfileModal() {
    const modal = document.getElementById("profile-modal");
    if (modal) modal.classList.remove("open");
}

function renderAuth() {
    const area = document.getElementById("auth-area");
    if (!area) return;

    const userJson = localStorage.getItem("dc_user");
    if (userJson) {
        const user = JSON.parse(userJson);
        const name = user.global_name || user.username;
        const avatarUrl = user.avatar
            ? `${DC_CDN}/avatars/${user.id}/${user.avatar}.png`
            : DEFAULT_AVATAR;

        area.innerHTML = `
            <div class="user-menu-wrap">
                <div class="user-badge" onclick="toggleUserDropdown()">
                    <img src="${avatarUrl}" alt="${name}" onerror="this.src='${DEFAULT_AVATAR}'">
                    <span>${name} ▾</span>
                </div>
                <div id="user-dropdown" class="user-dropdown">
                    <button class="dropdown-item" onclick="openProfileModal()">👤 Informace o účtu</button>
                    <button class="dropdown-item danger" onclick="logoutDiscord()">🚪 Odhlásit se</button>
                </div>
            </div>
        `;
    } else {
        area.innerHTML = `<button onclick="loginWithDiscord()" class="btn-dc-login">Přihlásit se</button>`;
    }
}

loadStatus();
loadTeam();
checkDiscordAuth();
setInterval(loadStatus, 30000);

window.addEventListener("DOMContentLoaded", () => {
    if (window.location.hash === "#pravidla") {
        const rulesLink = document.querySelectorAll(".nav-item")[1];
        showPage("pravidla", rulesLink);
    } else if (window.location.hash === "#ateam") {
        const teamLink = document.querySelectorAll(".nav-item")[2];
        showPage("ateam", teamLink);
    }
});