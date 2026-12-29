const PROTOCOL = "https" + "://";
const HOST = "muj-dc-bot" + ".onrender.com";

const STATUS_URL = "https://muj-dc-bot.onrender.com/api/status.json";
const TEAM_URL = "https://muj-dc-bot.onrender.com/api/team.json";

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

loadStatus();
loadTeam();
setInterval(loadStatus, 30000);