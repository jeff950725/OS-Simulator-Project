// FIFO 原理參考 OSTEP 第 22.3 節
// https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf#page=4
// 範例程式由 ChatGPT 撰寫

const form = document.getElementById("controls");
const table = document.getElementById("trace");
const summary = document.getElementById("summary");

// FIFO 頁面置換演算法
function runFIFO(pages, size) {

    const frames = Array(size).fill(null);
    const steps = [];

    let next = 0;

    for (const page of pages) {

        // 判斷頁面是否已經存在
        const hit = frames.includes(page);

        let removed = null;

        // 發生 Page Fault
        if (!hit) {

            // 記錄被換出的頁面
            removed = frames[next];

            // 放入新的頁面
            frames[next] = page;

            // 移動至下一個置換位置
            next = (next + 1) % size;
        }

        // 記錄每一步的頁框狀態
        steps.push({
            page,
            hit,
            removed,
            frames: frames.slice()
        });
    }

    return steps;
}

// LRU 原理參考 OSTEP 第 22.5 節 Using History: LRU
// https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf#page=7
// 範例程式由 ChatGPT 撰寫

function runLRU(pages, size) {

    const frames = Array(size).fill(null);

    // 記錄每個頁框最後使用的時間
    const lastUsed = Array(size).fill(0);

    const steps = [];

    for (let i = 0; i < pages.length; i++) {

        const page = pages[i];

        // 尋找頁面所在的位置
        let slot = frames.indexOf(page);

        const hit = slot !== -1;

        let removed = null;

        // 發生 Page Fault
        if (!hit) {

            // 找出最久沒有使用的位置
            const oldest = Math.min(...lastUsed);

            slot = lastUsed.indexOf(oldest);

            // 記錄被換出的頁面
            removed = frames[slot];

            // 放入新頁面
            frames[slot] = page;
        }

        // 命中和缺頁都要更新最後使用時間
        lastUsed[slot] = i + 1;

        // 保存當前狀態
        steps.push({
            page,
            hit,
            removed,
            frames: frames.slice()
        });
    }

    return steps;
}

// 新增表格的一列
function addRow(title, values) {

    const row = table.insertRow();

    const label = document.createElement("th");

    label.scope = "row";
    label.textContent = title;

    row.appendChild(label);

    for (const value of values) {

        const cell = row.insertCell();

        cell.textContent = value ?? "—";

        if (value === "Hit") {
            cell.className = "hit";
        }

        if (value === "Fault") {
            cell.className = "fault";
        }
    }
}

// 顯示模擬結果
const algorithm = document.getElementById("algorithm");

// 統計整組頁面序列
function getStats(name, steps) {

    const hits = steps.filter(s => s.hit).length;

    const faults = steps.length - hits;

    // 計算缺頁率，保留小數點後兩位
    const rate =
        (faults / steps.length * 100).toFixed(2);

    return {
        name,
        hits,
        faults,
        rate
    };
}

// 比較兩種演算法
function showComparison(fifo, lru) {

    const a = getStats("FIFO", fifo);
    const b = getStats("LRU", lru);

    // 找出最少缺頁次數
    const fewest = Math.min(a.faults, b.faults);

    // 判斷是否平手
    const badge = a.faults === b.faults
        ? "★ 並列最佳"
        : "★ 本組最佳";

    // 建立比較區域
    const group = document.createElement("span");

    group.className = "comparison";

    for (const stat of [a, b]) {

        // 判斷是否為最佳演算法
        const best = stat.faults === fewest;

        // 建立卡片
        const card = document.createElement("span");

        card.className = best
            ? "score best"
            : "score";

        // 演算法名稱
        const title = document.createElement("strong");

        title.textContent =
            stat.name + (best ? "　" + badge : "");

        // 缺頁率
        const rate = document.createElement("b");

        rate.textContent =
            "缺頁率 " + stat.rate + "%";

        // 將資料放入卡片
        card.append(
            title,
            rate,
            "命中 " + stat.hits +
            " 次 · 缺頁 " + stat.faults + " 次"
        );

        group.appendChild(card);
    }

    // 顯示比較結果
    summary.replaceChildren(
        group,
        "共 " + fifo.length +
        " 次存取，下表顯示 " +
        algorithm.value + " 的頁框變化"
    );
}

// 顯示模擬結果
function showResult(fifo, lru, size) {

    // 根據使用者選擇決定顯示哪個表格
    const steps = algorithm.value === "LRU" ? lru : fifo;

    // 顯示演算法比較卡片
    showComparison(fifo, lru);

    // 顯示頁面存取順序
    addRow("存取頁面", steps.map(s => s.page));

    // 顯示每個 Frame 的內容
    for (let i = 0; i < size; i++) {

        addRow(
            "Frame " + (i + 1),
            steps.map(s => s.frames[i])
        );
    }

    // 顯示命中及缺頁
    addRow(
        "結果",
        steps.map(s => s.hit ? "Hit" : "Fault")
    );

    // 顯示換出的頁面
    addRow(
        "換出頁面",
        steps.map(s => s.removed)
    );

    // 載入播放紀錄
    loadSteps(steps);
}

// 按下執行按鈕
form.addEventListener("submit", function (event) {

    event.preventDefault();

    // 清除上一次的表格
    table.replaceChildren();

    loadSteps([]);

    const raw =
        document.getElementById("pages").value.trim();

    const size =
        Number(document.getElementById("size").value);

    const tokens = raw.split(/\s+/);

    // 檢查頁面序列
    if (tokens.some(t =>
        !/^\d+$/.test(t) ||
        !Number.isSafeInteger(Number(t)))) {

        summary.textContent =
            "請用空格分隔頁碼，每個頁碼須為非負整數。";

        return;
    }

    // 檢查頁框數量
    if (!Number.isInteger(size) ||
        size < 1 || size > 10) {

        summary.textContent =
            "請輸入 1 到 10 之間的整數作為頁框數量。";

        return;
    }

        const pages = tokens.map(Number);

    // 執行兩種演算法
    const fifo = runFIFO(pages, size);

    const lru = runLRU(pages, size);

    // 顯示結果
    showResult(fifo, lru, size);
});

// 逐步檢視與自動播放
const player = document.getElementById("player");
const prevBtn = document.getElementById("prevStep");
const nextBtn = document.getElementById("nextStep");
const playBtn = document.getElementById("playBtn");
const reason = document.getElementById("reason");

let timeline = [];
let current = 0;
let timer = null;

// 暫停播放
function pausePlay() {

    clearInterval(timer);

    timer = null;

    playBtn.textContent = "自動播放";
}

// 載入演算法的執行紀錄
function loadSteps(steps) {

    pausePlay();

    timeline = steps;
    current = 0;

    player.hidden = steps.length === 0;

    playBtn.disabled = steps.length < 2;

    if (steps.length > 0) {
        showStep(0);
    }
}

// 顯示指定步驟
function showStep(i) {

    const step = timeline[i];

    if (!step) return;

    // 移除舊標示，加入新標示
    for (const row of table.rows) {

        row.cells[current + 1]
            .classList.remove("current");

        row.cells[i + 1]
            .classList.add("current");
    }

    current = i;

    // 自動捲動到目前的位置
    const cell = table.rows[0].cells[i + 1];

    cell.scrollIntoView({
        block: "nearest",
        inline: "center"
    });

    // 找出目前使用的頁框
    const frame = step.frames.indexOf(step.page) + 1;

    let info;

    // Page Hit
    if (step.hit) {

        info = "命中 Frame " + frame +
            "，不必換頁。";
    }

    // Page Fault，但還有空位
    else if (step.removed === null) {

        info = "缺頁，放入空的 Frame " +
            frame + "。";
    }

    // Page Fault，需要置換
    else {

        const rule = algorithm.value === "FIFO"
            ? "最早載入"
            : "最久未使用";

        info = "缺頁，換出" + rule +
            "的頁面 " + step.removed +
            "，新頁面放入 Frame " + frame + "。";
    }

    // 顯示目前步驟及置換原因
    reason.textContent =
        "第 " + (i + 1) + " / " + timeline.length +
        " 步，存取頁面 " + step.page + "。" + info;

    // 控制按鈕是否可以使用
    prevBtn.disabled = i === 0;

    nextBtn.disabled = i === timeline.length - 1;

    // 播放結束
    if (nextBtn.disabled) {

        pausePlay();

        if (timeline.length > 1) {
            playBtn.textContent = "重播";
        }
    }
}

// 上一步
prevBtn.addEventListener("click", () => {

    pausePlay();
    showStep(current - 1);

});

// 下一步
nextBtn.addEventListener("click", () => {

    pausePlay();
    showStep(current + 1);

});

// 自動播放與暫停
playBtn.addEventListener("click", () => {

    if (timer !== null) {
        pausePlay();
        return;
    }

    if (nextBtn.disabled) {
        showStep(0);
    }

    playBtn.textContent = "暫停";

    timer = setInterval(() => {
        showStep(current + 1);
    }, 1000);

});

// 修改輸入時清除舊紀錄
form.addEventListener("input", (event) => {

    if (event.target === algorithm) return;

    loadSteps([]);

    table.replaceChildren();

    summary.textContent =
        "輸入已變更，請重新執行模擬。";
});

// 切換演算法時保留目前的步數
algorithm.addEventListener("change", () => {

    // 尚未執行模擬時，不顯示結果
    if (timeline.length === 0) return;

    const saved = current;

    form.requestSubmit();

    showStep(saved);

});
