const PROTOCOL = "https" + "://";
const HOST = "muj-dc-bot" + ".onrender.com";

const STATUS_URL = "https://muj-dc-bot.onrender.com/api/status.json";
const TEAM_URL = "https://muj-dc-bot.onrender.com/api/team.json";

const DISCORD_CLIENT_ID = "1566499241852018872";
const REDIRECT_URI = window.location.origin + window.location.pathname;
const DC_API = PROTOCOL + "discord.com";
const DC_CDN = PROTOCOL + "cdn." + "discordapp.com";

const DEFAULT_AVATAR = "";

const WL_QUESTIONS = [
    {
        type: "radio",
        q: "1. Co znamená zkratka NVL (Not Valuing Your Life)?",
        options: [
            "Zákaz zabití hráče bez předchozí RP interakce.",
            "Povinnost vážit si života své postavy a chovat se podle toho v nebezpečných situacích.",
            "Používání informací z Discordu nebo streamu přímo ve hře."
        ]
    },
    {
        type: "radio",
        q: "2. K čemu slouží příkaz /do?",
        options: [
            "K popsání činnosti své postavy místo animace.",
            "K popsání situace, stavu nebo otázky na okolí, kde je přísně zakázáno lhát.",
            "K napsání soukromé OOC zprávy administrátorovi."
        ]
    },
    {
        type: "radio",
        q: "3. Jaké je maximální výkupné za všechna rukojmí dohromady při vykrádání?",
        options: [
            "25 000 $",
            "50 000 $",
            "100 000 $"
        ]
    },
    {
        type: "radio",
        q: "4. Za jak dlouho po obdržení PK se smíš pomstít hráči, který ti ho udělil (Revenge Kill)?",
        options: [
            "Ihned po probuzení v nemocnici.",
            "Po uplynutí 2 hodin.",
            "Nejdříve po uplynutí 12 hodin."
        ]
    },
    {
        type: "radio",
        q: "5. Co je to KOS (Kill On Sight)?",
        options: [
            "Napadení nebo zabití jiného hráče na první pohled bez jakékoliv předchozí RP interakce.",
            "Nereálné vytahování dlouhých zbraní z kapsy bez předchozího zaerpení.",
            "Odpojení se ze hry uprostřed probíhající RP akce."
        ]
    },
    {
        type: "radio",
        q: "6. Co znamená pravidlo PassiveRP?",
        options: [
            "Zákaz jakékoli nelegální aktivity během vyhlášeného Peace time.",
            "Povinnost brát v potaz, že na veřejných místech a u státních budov se pohybují fiktivní lidé (NPC/personál), i když je fyzicky nevidíte.",
            "Právo hráče kdykoliv zastavit GrossRP akci."
        ]
    },
    {
        type: "radio",
        q: "7. Kdy je povoleno použít pasivní rukojmí (vymyšlené přes /do) při vykrádání?",
        options: [
            "Kdykoliv, když se nepodaří najít reálného hráče.",
            "Pouze tehdy, pokud je na serveru méně než 15 hráčů.",
            "Pouze při vykrádání hlavní banky (Pacific Bank)."
        ]
    },
    {
        type: "radio",
        q: "8. Jaká je maximální doba únosu (pokud se obě strany nedohodnou jinak)?",
        options: [
            "1 hodina",
            "2 hodiny",
            "4 hodiny"
        ]
    },
    {
        type: "radio",
        q: "9. Jak dlouho po ujetí policii (PD/SD) se nesmíš odpojit ze hry ani schovat vozidlo do garáže?",
        options: [
            "5 minut",
            "15 minut",
            "30 minut"
        ]
    },
    {
        type: "radio",
        q: "10. Jak dlouho po obdržení CK (Character Kill) nesmíš žádat o vstup do své původní ani žádné jiné nelegální frakce?",
        options: [
            "3 dny",
            "7 dní",
            "14 dní"
        ]
    },
    {
        type: "radio",
        q: "11. Jaké jsou maximální početní limity členů v nelegálních frakcích?",
        options: [
            "Mafie: 30, Kartel: 35, Gang: 20 (s možností výjimky)",
            "Mafie: 25, Kartel: 30, Gang: 15",
            "Mafie: 20, Kartel: 25, Gang: 15"
        ]
    },
    {
        type: "radio",
        q: "12. Kdy je mezi hráči povoleno GrossRP (např. mučení)?",
        options: [
            "Vždy, když má útočník zbraň.",
            "Pouze s výslovným souhlasem všech zúčastněných (mezi schválenými nelegálními frakcemi platí automaticky).",
            "Pouze v nočních hodinách po 22:00."
        ]
    },
    {
        type: "radio",
        q: "13. Co je to AssPulling?",
        options: [
            "Nereálná jízda se supersportem v těžkém terénu.",
            "Nereálné vytahování objemných předmětů nebo dlouhých zbraní z kapsy bez předchozího zaerpení.",
            "Záměrné provokování a lákání policie bez pádného důvodu."
        ]
    },
    {
        type: "radio",
        q: "14. Kolik členů PD musí být minimálně na serveru, aby bylo povoleno provést únos?",
        options: [
            "Minimálně 2 členové PD.",
            "Minimálně 4 členové PD.",
            "Minimálně 6 členů PD."
        ]
    },
    {
        type: "radio",
        q: "15. Kdy je povoleno okrást členy státních složek (PD/SD)?",
        options: [
            "Plošně kdykoliv, když je zastřelíte nebo unesete.",
            "Plošné okrádání je zakázáno – vzít si můžete zpět své zabavené věci, náboje, jídlo, pití a v přestřelce s pádným RP důvodem i zbraň.",
            "Nikdy, ani své vlastní věci si vzít nesmíte."
        ]
    },
    {
        type: "text",
        q: "16. Vysvětli vlastními slovy rozdíl mezi IC a OOC a uveď 2 příklady Mixingu:"
    },
    {
        type: "text",
        q: "17. Vysvětli, co je to MetaGaming a jak se projevuje při používání Discordu během hraní:"
    },
    {
        type: "text",
        q: "18. Vyjmenuj alespoň 3 druhy FearRP z našich pravidel a vysvětli, jak se při nich musí postava chovat:"
    },
    {
        type: "text",
        q: "19. Jaký je rozdíl mezi PK (Player Kill) a CK (Character Kill) a jak je to při zrušení celé nelegální frakce?"
    },
    {
        type: "text",
        q: "20. Popiš RP situaci: Míří na tebe dva ozbrojení muži se zbraněmi a chtějí po tobě, abys zvedl ruce a odevzdal vysílačku. Jak se zachováš a jaké konkrétní příkazy (/me, /do) použiješ?"
    },
    {
        type: "text",
        q: "21. Jak postupuješ, když máš pocit, že jiný hráč během RP akce porušil pravidla? Smíš akci přerušit?"
    },
    {
        type: "text",
        q: "22. Jaký je tvůj plán a příběh postavy, kterou chceš na Forex RP hrát (do jaké frakce míříš a proč)?"
    }
];
let wlTimerInterval = null;
let wlStartTime = null;
let currentUserWL = { attempts: 0, status: "none", is_wl_staff: false };
let allAdminUsers = [];
let isWLTestActive = false;

function showPage(pageId, linkEl) {
    if (isWLTestActive && pageId !== "whitelist" && pageId !== "gdpr") {
        alert("⚠️ Právě vyplňuješ Whitelist test! Dokonči ho a odešli, než přejdeš na jinou stránku.");
        return;
    }

    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));

    const target = document.getElementById(pageId);
    if (target) target.classList.add('active');
    if (linkEl) linkEl.classList.add('active');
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
    }
}

function copyF8() {
    navigator.clipboard.writeText("connect 85.239.155.118:30120");
    const badge = document.getElementById("f8-copied");
    badge.style.display = "inline";
    setTimeout(() => { badge.style.display = "none"; }, 2000);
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
    const navVedeni = document.getElementById("nav-vedeni");
    if (navVedeni) navVedeni.style.display = "none";
    renderAuth();
    updateWLPageState();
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
                await fetchUserServerInfo(user.id);
            } else {
                logoutDiscord();
                return;
            }
        } catch (e) {
            console.error("Chyba DC auth:", e);
        }
    }
    renderAuth();
    updateWLPageState();
}

async function fetchUserServerInfo(userId) {
    try {
        const userJson = localStorage.getItem("dc_user");
        let query = "";
        if (userJson) {
            const u = JSON.parse(userJson);
            const name = encodeURIComponent(u.global_name || u.username || "");
            const tag = encodeURIComponent(u.username || "");
            const avatar = encodeURIComponent(u.avatar ? `${DC_CDN}/avatars/${u.id}/${u.avatar}.png` : "");
            query = `?track=1&name=${name}&tag=${tag}&avatar=${avatar}`;
        }

        const res = await fetch(`${PROTOCOL}${HOST}/api/user/${userId}${query}`);
        if (res.ok) {
            const info = await res.json();
            currentUserWL = {
                attempts: info.wl_attempts || 0,
                status: info.wl_status || "none",
                is_wl_staff: !!info.is_wl_staff,
                minutes: info.minutes || 0,
                roles: info.roles || [],
                joined_at: info.joined_at || "-"
            };
            const navVedeni = document.getElementById("nav-vedeni");
            if (navVedeni) {
                navVedeni.style.display = currentUserWL.is_wl_staff ? "inline-block" : "none";
            }
        }
    } catch (e) {
        console.error("Chyba načtení info:", e);
    }
}

function getWLStatusText(status, attempts) {
    if (status === "approved") return `✅ Schváleno (Pokusů: ${attempts})`;
    if (status === "pending") return `⏳ Čeká na kontrolu A-Teamu (Pokus č. ${attempts})`;
    if (status === "rejected") return `❌ Zamítnuto (Dosavadní pokusy: ${attempts} – můžeš zkusit znovu)`;
    return `⚪ Zatím nesplněno (Dosavadní pokusy: ${attempts})`;
}

function updateWLPageState() {
    const banner = document.getElementById("wl-user-status-banner");
    const btn = document.getElementById("btn-start-wl");
    if (!banner || !btn) return;

    const userJson = localStorage.getItem("dc_user");
    if (!userJson) {
        banner.innerHTML = "⚠️ Pro spuštění Whitelist testu se musíš nejprve přihlásit přes Discord vpravo nahoře.";
        btn.style.display = "none";
        return;
    }

    banner.innerHTML = `Tvůj aktuální stav: <strong>${getWLStatusText(currentUserWL.status, currentUserWL.attempts)}</strong>`;

        if (!currentUserWL.is_wl_staff && (currentUserWL.status === "approved" || currentUserWL.status === "pending")) {
        btn.style.display = "none";
    } else {
        btn.style.display = "inline-block";
    }
}

function startWLTest() {
    const userJson = localStorage.getItem("dc_user");
    if (!userJson) {
        alert("Nejprve se prosím přihlas přes Discord!");
        return;
    }

    const container = document.getElementById("wl-questions-container");
    container.innerHTML = WL_QUESTIONS.map((item, idx) => {
        if (item.type === "radio") {
            const optsHtml = item.options.map((opt) => `
                <label class="wl-radio-label">
                    <input type="radio" name="wl_q_${idx}" value="${opt}">
                    <span>${opt}</span>
                </label>
            `).join("");
            return `
                <div class="wl-question-item">
                    <div class="wl-question-title">${item.q}</div>
                    ${optsHtml}
                </div>
            `;
        } else {
            return `
                <div class="wl-question-item">
                    <div class="wl-question-title">${item.q}</div>
                    <textarea id="wl_q_${idx}" class="wl-textarea" placeholder="Napiš svou odpověď..."></textarea>
                </div>
            `;
        }
    }).join("");

    document.getElementById("wl-intro-box").style.display = "none";
    document.getElementById("wl-done-box").style.display = "none";
    document.getElementById("wl-test-box").style.display = "block";
    
    isWLTestActive = true;
    wlStartTime = Date.now();
    clearInterval(wlTimerInterval);
    wlTimerInterval = setInterval(() => {
        const diffSec = Math.floor((Date.now() - wlStartTime) / 1000);
        const mins = String(Math.floor(diffSec / 60)).padStart(2, "0");
        const secs = String(diffSec % 60).padStart(2, "0");
        document.getElementById("wl-timer-display").textContent = `${mins}:${secs}`;
    }, 1000);
}
async function submitWLTest() {
    const userJson = localStorage.getItem("dc_user");
    if (!userJson) return;
    const user = JSON.parse(userJson);

    const answers = [];
    for (let i = 0; i < WL_QUESTIONS.length; i++) {
        const item = WL_QUESTIONS[i];
        let ansVal = "";
        if (item.type === "radio") {
            const checked = document.querySelector(`input[name="wl_q_${i}"]:checked`);
            ansVal = checked ? checked.value : "";
        } else {
            const ta = document.getElementById(`wl_q_${i}`);
            ansVal = ta ? ta.value.trim() : "";
        }

        if (!ansVal) {
            alert(`Prosím vyplň odpověď u otázky č. ${i + 1}!`);
            return;
        }
        answers.push({ question: item.q, answer: ansVal });
    }

    clearInterval(wlTimerInterval);
    const durationSec = Math.floor((Date.now() - wlStartTime) / 1000);
    const avatarUrl = user.avatar ? `${DC_CDN}/avatars/${user.id}/${user.avatar}.png` : DEFAULT_AVATAR;

    try {
        const res = await fetch(`${PROTOCOL}${HOST}/api/wl/submit`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                user_id: user.id,
                username: user.global_name || user.username,
                avatar: avatarUrl,
                duration_sec: durationSec,
                answers: answers
            })
        });
        const data = await res.json();
        if (res.ok && data.ok) {
            isWLTestActive = false;
            currentUserWL.status = "pending";
            currentUserWL.attempts = data.attempt;
            document.getElementById("wl-test-box").style.display = "none";
            document.getElementById("wl-done-box").style.display = "block";
        } else {
            alert(data.error || "Chyba při odesílání žádosti.");
        }
    } catch (e) {
        alert("Nepodařilo se spojit s botem. Zkus to prosím za chvilku.");
    }
}

function switchAdminTab(tabName) {
    const wlTab = document.getElementById("admin-tab-wl");
    const usersTab = document.getElementById("admin-tab-users");
    const btnWl = document.getElementById("tab-btn-wl");
    const btnUsers = document.getElementById("tab-btn-users");

    if (tabName === "wl") {
        wlTab.style.display = "block";
        usersTab.style.display = "none";
        btnWl.classList.add("active");
        btnUsers.classList.remove("active");
        loadAdminWL();
    } else {
        wlTab.style.display = "none";
        usersTab.style.display = "block";
        btnWl.classList.remove("active");
        btnUsers.classList.add("active");
        loadAdminUsers();
    }
}

async function loadAdminWL() {
    const listEl = document.getElementById("admin-wl-list");
    const userJson = localStorage.getItem("dc_user");
    if (!userJson || !listEl) return;
    const user = JSON.parse(userJson);

    listEl.innerHTML = "<p class='loading-text'>Načítám čekající žádosti o Whitelist...</p>";
    try {
        const res = await fetch(`${PROTOCOL}${HOST}/api/wl/list?admin_id=${user.id}`);
        if (!res.ok) {
            listEl.innerHTML = "<p class='loading-text'>Nemáš oprávnění zobrazit žádosti.</p>";
            return;
        }
        const data = await res.json();
        const pending = data.pending || [];

        if (pending.length === 0) {
            listEl.innerHTML = "<div class='wl-card' style='text-align:center;'>🎉 Aktuálně zde nejsou žádné nevyřízené žádosti o Whitelist.</div>";
            return;
        }

        listEl.innerHTML = pending.map((app, index) => {
            const mins = Math.floor(app.duration_sec / 60);
            const secs = app.duration_sec % 60;
            const ansHtml = (app.answers || []).map(a => `
                <div class="wl-ans-box">
                    <div class="wl-ans-q">${a.question}</div>
                    <div class="wl-ans-a">${a.answer}</div>
                </div>
            `).join("");

            return `
                <div class="wl-app-card" id="app-card-${app.id}">
                    <div class="wl-app-top" onclick="document.getElementById('app-det-${index}').classList.toggle('open')">
                        <div class="wl-app-user">
                            <img src="${app.avatar || DEFAULT_AVATAR}" onerror="this.src='${DEFAULT_AVATAR}'">
                            <div>
                                <div style="font-weight:700; font-size:17px;">${app.username} <span style="color:#7dd3fc; font-size:13px;">(Pokus č. ${app.attempt})</span></div>
                                <div style="color:#94a3b8; font-size:13px;">Odesláno: ${app.submitted_at} • ⏱️ Čas testu: ${mins} min ${secs} s</div>
                            </div>
                        </div>
                        <div style="color:#38bdf8; font-weight:700; font-size:14px;">Rozkliknout odpovědi ▾</div>
                    </div>
                    <div id="app-det-${index}" class="wl-app-details">
                        ${ansHtml}
                                                <div class="wl-admin-actions">
                            <button class="btn-approve" onclick="reviewWL('${app.id}', 'approve')">✅ Udělit Whitelist</button>
                            <button class="btn-reject" onclick="reviewWL('${app.id}', 'reject')">❌ Zamítnout</button>
                            <button class="btn-reject" style="background:#475569;" onclick="reviewWL('${app.id}', 'delete')">🗑️ Smazat žádost</button>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    } catch (e) {
        listEl.innerHTML = "<p class='loading-text'>Chyba při načítání žádostí.</p>";
    }
}

async function reviewWL(appId, decision) {
    const userJson = localStorage.getItem("dc_user");
    if (!userJson) return;
    const admin = JSON.parse(userJson);

    let reason = "";
    if (decision === "reject") {
        reason = prompt("Zadej důvod zamítnutí (nebo nech prázdné):") || "";
    } else if (decision === "approve") {
        if (!confirm("Opravdu chceš tomuto hráči udělit Whitelist a přidělit roli na Discordu?")) return;
    } else if (decision === "delete") {
        if (!confirm("Opravdu chceš tuto žádost jen smazat (bez přidělení role a bez odeslání DM)?")) return;
    }

    try {
        const res = await fetch(`${PROTOCOL}${HOST}/api/wl/review`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                admin_id: admin.id,
                app_id: appId,
                decision: decision,
                reason: reason
            })
        });
        const data = await res.json();
        if (res.ok && data.ok) {
            const card = document.getElementById(`app-card-${appId}`);
            if (card) card.remove();
            if (decision === "approve") {
                alert("✅ Whitelist udělen, role přidělena a DM odeslána!");
            } else if (decision === "reject") {
                alert("❌ Žádost zamítnuta a hráč informován v DM.");
            } else {
                alert("🗑️ Žádost byla smazána.");
            }
        } else {
            alert(data.error || "Chyba při vyhodnocování.");
        }
    } catch (e) {
        alert("Nepodařilo se spojit s botem.");
    }
}

async function loadAdminUsers() {
    const listEl = document.getElementById("admin-users-list");
    const userJson = localStorage.getItem("dc_user");
    if (!userJson || !listEl) return;
    const admin = JSON.parse(userJson);

    listEl.innerHTML = "<p class='loading-text'>Načítám přihlášené uživatele...</p>";
    try {
        const res = await fetch(`${PROTOCOL}${HOST}/api/wl/users?admin_id=${admin.id}`);
        if (!res.ok) {
            listEl.innerHTML = "<p class='loading-text'>Nemáš oprávnění zobrazit uživatele.</p>";
            return;
        }
        const data = await res.json();
        allAdminUsers = data.users || [];
        renderAdminUsersList(allAdminUsers);
    } catch (e) {
        listEl.innerHTML = "<p class='loading-text'>Chyba při načítání uživatelů.</p>";
    }
}

function filterAdminUsers() {
    const q = (document.getElementById("admin-user-search")?.value || "").toLowerCase().trim();
    if (!q) {
        renderAdminUsersList(allAdminUsers);
        return;
    }
    const filtered = allAdminUsers.filter(u =>
        (u.name || "").toLowerCase().includes(q) ||
        (u.tag || "").toLowerCase().includes(q) ||
        (u.user_id || "").includes(q)
    );
    renderAdminUsersList(filtered);
}

function renderAdminUsersList(users) {
    const listEl = document.getElementById("admin-users-list");
    if (!listEl) return;

    if (!users || users.length === 0) {
        listEl.innerHTML = "<div class='wl-card' style='text-align:center;'>Zatím zde nejsou žádní přihlášení uživatelé.</div>";
        return;
    }

    listEl.innerHTML = users.map((u, idx) => {
        const rolesHtml = (u.roles && u.roles.length > 0)
            ? u.roles.map(r => `<span class="role-pill">${r}</span>`).join("")
            : "<span style='color:#94a3b8;'>Žádné role</span>";

        return `
            <div class="wl-app-card" id="admin-user-card-${u.user_id}">
                <div class="wl-app-top" onclick="document.getElementById('user-det-${idx}').classList.toggle('open')">
                    <div class="wl-app-user">
                        <img src="${u.avatar || DEFAULT_AVATAR}" onerror="this.src='${DEFAULT_AVATAR}'">
                        <div>
                            <div style="font-weight:700; font-size:17px;">${u.name} <span style="color:#7dd3fc; font-size:13px;">(@${u.tag})</span></div>
                            <div style="color:#94a3b8; font-size:13px;">Poslední přihlášení: ${u.last_login} • ${u.on_dc ? "🟢 Na Discordu" : "🔴 Mimo Discord"}</div>
                        </div>
                    </div>
                    <div style="color:#38bdf8; font-weight:700; font-size:14px;">Zobrazit profil ▾</div>
                </div>
                <div id="user-det-${idx}" class="wl-app-details">
                    <div class="wl-ans-box"><div class="wl-ans-q">🆔 Discord ID</div><div class="wl-ans-a">${u.user_id}</div></div>
                    <div class="wl-ans-box"><div class="wl-ans-q">⏱️ Odehraný čas na serveru</div><div class="wl-ans-a">${formatPlaytime(u.minutes || 0)}</div></div>
                    <div class="wl-ans-box"><div class="wl-ans-q">🎫 Stav Whitelistu</div><div class="wl-ans-a">${getWLStatusText(u.wl_status, u.wl_attempts)}</div></div>
                    <div class="wl-ans-box"><div class="wl-ans-q">📅 První přihlášení na web / Na Discordu od</div><div class="wl-ans-a">${u.first_login} / ${u.joined_at}</div></div>
                    <div class="wl-ans-box"><div class="wl-ans-q">🛡️ Role na Discord serveru</div><div class="modal-roles" style="margin-top:6px;">${rolesHtml}</div></div>
                    <div class="wl-admin-actions">
                        <button class="btn-reject" onclick="deleteAdminUser('${u.user_id}', '${u.name.replace(/'/g, "\\'")}')">🗑️ Smazat údaje uživatele (GDPR)</button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

async function deleteAdminUser(targetUserId, targetName) {
    const userJson = localStorage.getItem("dc_user");
    if (!userJson) return;
    const admin = JSON.parse(userJson);

    if (!confirm(`Opravdu chceš trvale smazat všechny uložené údaje uživatele ${targetName} (záznam z webu, Whitelist historii i odehraný čas)?`)) {
        return;
    }

    try {
        const res = await fetch(`${PROTOCOL}${HOST}/api/wl/users/delete`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                admin_id: admin.id,
                user_id: targetUserId
            })
        });
        const data = await res.json();
        if (res.ok && data.ok) {
            allAdminUsers = allAdminUsers.filter(u => u.user_id !== targetUserId);
            const card = document.getElementById(`admin-user-card-${targetUserId}`);
            if (card) card.remove();
            alert(`✅ Veškeré uložené údaje uživatele ${targetName} byly trvale smazány.`);
        } else {
            alert(data.error || "Chyba při mazání údajů uživatele.");
        }
    } catch (e) {
        alert("Nepodařilo se spojit s botem.");
    }
}

function toggleUserDropdown() {
    const dd = document.getElementById("user-dropdown");
    if (dd) dd.classList.toggle("open");
}

document.addEventListener("click", (e) => {
    const wrap = document.querySelector(".user-menu-wrap");
    const dd = document.getElementById("user-dropdown");
    if (wrap && dd && !wrap.contains(e.target)) dd.classList.remove("open");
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
    const avatarUrl = user.avatar ? `${DC_CDN}/avatars/${user.id}/${user.avatar}.png` : DEFAULT_AVATAR;

    document.getElementById("modal-avatar").src = avatarUrl;
    document.getElementById("modal-name").textContent = name;
    document.getElementById("modal-tag").textContent = "@" + user.username;
    document.getElementById("modal-dcid").textContent = user.id;
    document.getElementById("modal-playtime").textContent = "Načítám...";
    document.getElementById("modal-wl-status").textContent = "Načítám...";
    document.getElementById("modal-joined").textContent = "Načítám...";
    document.getElementById("modal-roles").innerHTML = "-";

    document.getElementById("profile-modal").classList.add("open");

    await fetchUserServerInfo(user.id);
    document.getElementById("modal-playtime").textContent = formatPlaytime(currentUserWL.minutes || 0);
    document.getElementById("modal-wl-status").textContent = getWLStatusText(currentUserWL.status, currentUserWL.attempts);
    document.getElementById("modal-joined").textContent = currentUserWL.joined_at || "-";
    if (currentUserWL.roles && currentUserWL.roles.length > 0) {
        document.getElementById("modal-roles").innerHTML = currentUserWL.roles.map(r => `<span class="role-pill">${r}</span>`).join("");
    } else {
        document.getElementById("modal-roles").textContent = "Žádné role";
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
        const avatarUrl = user.avatar ? `${DC_CDN}/avatars/${user.id}/${user.avatar}.png` : DEFAULT_AVATAR;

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
        showPage("pravidla", document.querySelectorAll(".nav-item")[1]);
    } else if (window.location.hash === "#whitelist") {
        showPage("whitelist", document.querySelectorAll(".nav-item")[2]);
    } else if (window.location.hash === "#ateam") {
        showPage("ateam", document.querySelectorAll(".nav-item")[3]);
    }
});
