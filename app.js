// Защита от XSS-инъекций (Кибербезопасность 2026)
function sanitizeHTML(str) {
    const temp = document.createElement('div');
    temp.textContent = str;
    return temp.innerHTML;
}

// Эталонные данные оборудования ОАО «Полесье» (г. Пинск)
const defaultMachines = [
    {
        id: "t858",
        name: "Thies T858",
        origin: "Germany • HT-Dyeing",
        temp: "98.5 °C",
        ph: "4.60",
        status: "В РАБОТЕ (КРАШЕНИЕ)",
        batch: "Партия #2026-881 (ПАН ВОРС)"
    },
    {
        id: "t737xl",
        name: "Thies T737 XL",
        origin: "Germany • XL Volume",
        temp: "85.0 °C",
        ph: "4.85",
        status: "ФИКСАЦИЯ ЦВЕТА",
        batch: "Партия #2026-884 (Полушерсть)"
    },
    {
        id: "bellini",
        name: "LORIS BELLINI-Leonardo 680-Mac 1-IN11820",
        origin: "Italy • Robotic Mac 1",
        temp: "102.0 °C",
        ph: "5.10",
        status: "ДОЗИРОВАНИЕ ЭЛЕКТРОЛИТА",
        batch: "Партия #2026-890 (Смесовая)"
    },
    {
        id: "obem",
        name: "OBEM SpA (Via alla Brignana 21, Biella, Italy)",
        origin: "Biella, Italy • Low Liquor Ratio",
        temp: "74.0 °C",
        ph: "6.80",
        status: "ПРОМЫВКА / СМЯГЧЕНИЕ",
        batch: "Партия #2026-892 (Акрил/Шерсть)"
    }
];

const defaultLogs = [
    {
        time: "28.11.2026 — 09:40",
        machine: "LORIS BELLINI-Leonardo 680-Mac 1-IN11820",
        batch: "Партия #890 | pH: 5.10 | ΔE: 0.19",
        note: "Спектрофотометрия пройдена. Концентрация выравнивателя в норме."
    },
    {
        time: "28.11.2026 — 08:55",
        machine: "Thies T858",
        batch: "Партия #881 | pH: 4.60 | Жесткость: 0.05",
        note: "Анализ умягченной воды и уксуснокислого буфера подтвержден."
    },
    {
        time: "28.11.2026 — 08:15",
        machine: "OBEM SpA (Biella, Italy)",
        batch: "Партия #892 | pH: 6.80 | Тест трения: 5/5",
        note: "Катионактивный мягчитель введен. Остаточная ванна чистая."
    }
];

// Инициализация хранилища
function getMachines() {
    const data = localStorage.getItem('polesie_machines');
    if (!data) {
        localStorage.setItem('polesie_machines', JSON.stringify(defaultMachines));
        return defaultMachines;
    }
    return JSON.parse(data);
}

function getLogs() {
    const data = localStorage.getItem('polesie_logs');
    if (!data) {
        localStorage.setItem('polesie_logs', JSON.stringify(defaultLogs));
        return defaultLogs;
    }
    return JSON.parse(data);
}

// Рендер на главной странице
function renderDashboard() {
    const grid = document.getElementById('machines-grid');
    if (grid) {
        const machines = getMachines();
        grid.innerHTML = machines.map(m => `
            <div class="glass rounded-xl p-5 flex flex-col justify-between border border-slate-800 hover:border-cyan-500/50 transition">
                <div>
                    <div class="flex justify-between items-center text-[10px] font-mono text-slate-400 mb-2">
                        <span>${sanitizeHTML(m.origin)}</span>
                        <span class="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">${sanitizeHTML(m.status)}</span>
                    </div>
                    <h4 class="font-bold text-white text-base leading-snug mb-3">${sanitizeHTML(m.name)}</h4>
                </div>
                <div class="space-y-2 border-t border-slate-800/80 pt-3 font-mono text-xs">
                    <div class="flex justify-between"><span class="text-slate-400">Температура:</span><span class="text-cyan-300 font-bold">${sanitizeHTML(m.temp)}</span></div>
                    <div class="flex justify-between"><span class="text-slate-400">Кислотность (pH):</span><span class="text-emerald-400 font-bold">${sanitizeHTML(m.ph)}</span></div>
                    <div class="text-[11px] text-slate-300 truncate pt-1">${sanitizeHTML(m.batch)}</div>
                </div>
            </div>
        `).join('');
    }

    const logsBox = document.getElementById('lab-logs');
    if (logsBox) {
        const logs = getLogs();
        logsBox.innerHTML = logs.map(l => `
            <div class="bg-slate-950/80 border border-slate-800/90 rounded-xl p-3.5 space-y-1">
                <div class="flex flex-wrap justify-between text-xs font-mono">
                    <span class="text-cyan-400 font-bold">${sanitizeHTML(l.machine)}</span>
                    <span class="text-slate-500">${sanitizeHTML(l.time)}</span>
                </div>
                <div class="text-xs font-mono text-emerald-300">${sanitizeHTML(l.batch)}</div>
                <p class="text-xs text-slate-300">${sanitizeHTML(l.note)}</p>
            </div>
        `).join('');
    }
}

// Логика Админ-панели
function handleAdminLogin(e) {
    e.preventDefault();
    const pin = document.getElementById('admin-pin').value.trim();
    if (pin === 'Polesie2026') {
        document.getElementById('login-screen').classList.add('hidden');
        document.getElementById('admin-dashboard').classList.remove('hidden');
        renderAdminMachines();
    } else {
        alert('ОШИБКА ДОСТУПА: Неверный ключ химлаборатории!');
    }
}

function renderAdminMachines() {
    const container = document.getElementById('admin-machines-list');
    if (!container) return;
    const machines = getMachines();
    container.innerHTML = machines.map((m, idx) => `
        <div class="bg-slate-950 border border-slate-800 p-4 rounded-xl space-y-2.5">
            <h4 class="font-bold text-sm text-cyan-300">${sanitizeHTML(m.name)}</h4>
            <div class="grid grid-cols-2 gap-2 text-xs font-mono">
                <div>
                    <label class="text-slate-400">Темп. (°C):</label>
                    <input id="temp-${idx}" value="${sanitizeHTML(m.temp)}" class="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white mt-0.5">
                </div>
                <div>
                    <label class="text-slate-400">pH ванны:</label>
                    <input id="ph-${idx}" value="${sanitizeHTML(m.ph)}" class="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white mt-0.5">
                </div>
            </div>
            <div class="text-xs font-mono">
                <label class="text-slate-400">Статус:</label>
                <input id="status-${idx}" value="${sanitizeHTML(m.status)}" class="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white mt-0.5">
            </div>
            <button onclick="saveMachine(${idx})" class="w-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 py-1.5 rounded text-xs font-mono font-bold transition">
                Сохранить параметры узла
            </button>
        </div>
    `).join('');
}

function saveMachine(idx) {
    const machines = getMachines();
    machines[idx].temp = document.getElementById(`temp-${idx}`).value;
    machines[idx].ph = document.getElementById(`ph-${idx}`).value;
    machines[idx].status = document.getElementById(`status-${idx}`).value;
    localStorage.setItem('polesie_machines', JSON.stringify(machines));
    alert('Параметры синхронизированы с дашбордом цеха!');
}

function addNewLabLog(e) {
    e.preventDefault();
    const logs = getLogs();
    const machine = document.getElementById('log-machine').value;
    const batch = document.getElementById('log-batch').value;
    const note = document.getElementById('log-note').value;

    const now = new Date();
    const timeStr = `28.11.2026 — ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;

    logs.unshift({ time: timeStr, machine, batch, note });
    localStorage.setItem('polesie_logs', JSON.stringify(logs));
    document.getElementById('log-batch').value = '';
    document.getElementById('log-note').value = '';
    alert('Протокол анализа опубликован на главной странице!');
}

function resetDefaultData() {
    localStorage.removeItem('polesie_machines');
    localStorage.removeItem('polesie_logs');
    renderAdminMachines();
    alert('Данные сброшены к эталонным значениям 28.11.2026.');
}

// Встроенный ИИ-Агент 2026 (Экспертная база знаний химлаборатории Пинск)
function askAI(queryText) {
    const input = document.getElementById('ai-input');
    if (input) {
        input.value = queryText;
        handleChatSubmit(new Event('submit'));
    }
}

function handleChatSubmit(e) {
    if (e.preventDefault) e.preventDefault();
    const input = document.getElementById('ai-input');
    const chatBox = document.getElementById('ai-chat-box');
    if (!input || !chatBox) return;

    const userText = input.value.trim();
    if (!userText) return;

    // Вывод вопроса пользователя
    chatBox.innerHTML += `
        <div class="bg-cyan-950/60 border border-cyan-500/30 p-2.5 rounded-xl text-cyan-200 ml-6 text-right">
            ${sanitizeHTML(userText)}
        </div>
    `;
    input.value = '';

    // Генерация ответа ИИ-Технолога
    const q = userText.toLowerCase();
    let reply = "Анализирую регламент химлаборатории ОАО «Полесье» (г. Пинск)... Для идеальной ровноты крашения контролируйте удельную электропроводность воды (<15 мкСм/см) и точность дозирования буферной кислоты.";

    if (q.includes("t858") || q.includes("858")) {
        reply = "<b>[Thies T858]:</b> Рекомендуемый гидромодуль 1:7. При крашении ПАН-волокна катионными красителями поддерживайте pH 4.5–4.8 (уксусная кислота + ацетат натрия). Скорость подъема температуры в зоне стеклования (78–92°C) — не более 0.8°C/мин.";
    } else if (q.includes("737") || q.includes("xl")) {
        reply = "<b>[Thies T737 XL]:</b> Из-за увеличенного объема партии особое внимание уделите реверсу циркуляции насоса (Внутрь-Наружу / Наружу-Внутрь) и введению выравнивателя за 10 минут до подачи основного красителя.";
    } else if (q.includes("bellini") || q.includes("leonardo") || q.includes("680") || q.includes("in11820")) {
        reply = "<b>[LORIS BELLINI - Leonardo 680 - Mac 1 - IN11820]:</b> Контролируйте дифференциальное давление (ΔP = 0.6–0.9 бар). Лабораторный отбор пробы на спектрофотометр производить после 25 минут изотермической выдержки при 98–102°C.";
    } else if (q.includes("obem") || q.includes("biella") || q.includes("brignana")) {
        reply = "<b>[OBEM SpA, Via alla Brignana 21, Biella, Italy]:</b> При работе на горизонтальных модулях OBEM критически важно отсутствие пенообразования. Используйте силиконовый антивспениватель 0.2 г/л и проверяйте остаточную перекись перед крашением.";
    } else if (q.includes("ph") || q.includes("кислот")) {
        reply = "<b>[Контроль pH]:</b> Для катионного и кислотного крашения в цеху ОАО «Полесье» оптимум pH составляет 4.5–5.2. Отклонение более чем на 0.3 ед. требует корректировки дозировочного насоса.";
    }

    setTimeout(() => {
        chatBox.innerHTML += `
            <div class="bg-slate-900/95 border border-emerald-500/30 p-3 rounded-xl text-slate-200 mr-4">
                🤖 ${reply}
            </div>
        `;
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 300);
}

document.addEventListener('DOMContentLoaded', renderDashboard);
