// 取得 HTML 元素
const form = document.getElementById("cpuForm");
const rows = document.getElementById("processRows");

// 建立儲存程序的陣列
const processes = [];

// 顯示所有程序
function showProcesses() {

    document.getElementById("fcfsResult").textContent = "";

    // 清除舊的甘特圖
    drawGantt([]);

    // 清除原本的表格內容
    rows.replaceChildren();

    // 逐一讀取陣列中的程序
    for (const p of processes) {

        // 新增一列
        const row = rows.insertRow();

        // 新增三個儲存格
        row.insertCell().textContent = p.id;
        row.insertCell().textContent = p.arrival;
        row.insertCell().textContent = p.burst;
    }
}

// 監聽加入清單事件
form.addEventListener("submit", function (event) {

    // 防止網頁重新整理
    event.preventDefault();

    // 建立程序物件
    const p = {
        id: "P" + (processes.length + 1),

        arrival:
            document.getElementById("arrival").valueAsNumber,

        burst:
            document.getElementById("burst").valueAsNumber
    };

    // 將物件加入陣列
    processes.push(p);

    // 更新表格
    showProcesses();
});

// 清空程序清單
document.getElementById("clearBtn").addEventListener("click", function () {

    processes.length = 0;

    showProcesses();
});

// FCFS（First-Come, First-Served）
// 原理參考 UIC CPU Scheduling 6.3.1
// https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/6_CPU_Scheduling.html
// 程式由 ChatGPT 協助撰寫
function fcfs(list) {

    // 複製陣列，依照到達時間由小到大排序
    const queue = [...list].sort((a, b) => a.arrival - b.arrival);

    // 儲存排程結果
    const timeline = [];

    // CPU 目前的時間
    let time = 0;

    // 所有程序的等待時間總和
    let totalWait = 0;

    // 依序處理每一個程序
    for (const p of queue) {

        // 計算開始時間
        const start = Math.max(time, p.arrival);

        // 判斷 CPU 是否有閒置時間
        if (start > time) {

            timeline.push({
                id: "閒置",
                start: time,
                end: start
            });
        }

        // 計算完成時間
        const end = start + p.burst;

        // 計算等待時間
        const wait = start - p.arrival;

        // 儲存這個程序的排程結果
        timeline.push({
            id: p.id,
            start,
            end,
            wait
        });

        // 累加等待時間
        totalWait += wait;

        // 更新 CPU 時間
        time = end;
    }

    // 計算平均等待時間
    const average = queue.length ? totalWait / queue.length : 0;

    // 回傳計算結果
    return { timeline, average };
}

// 按下執行 FCFS 按鈕
// FCFS 和 SJF 共用的排程與顯示功能
function runSchedule(name, algorithm) {

    // 取得結果顯示區域
    const output = document.getElementById("fcfsResult");

    // 檢查程序清單
    if (processes.length === 0) {

        output.textContent = "請先加入程序";

        drawGantt([]);

        return;
    }

    // 執行指定的演算法
    const { timeline, average } = algorithm(processes);

    // 繪製甘特圖
    drawGantt(timeline);

    // 顯示目前使用的演算法名稱
    const lines = [name + " 排程結果"];

    // 逐一讀取排程結果
    for (const s of timeline) {

        let line = `${s.start}～${s.end}　${s.id}`;

        if (s.wait !== undefined) {

            line += `　等待 ${s.wait}`;
        }

        lines.push(line);
    }

    // 顯示平均等待時間
    lines.push("平均等待時間 = " + average.toFixed(2));

    output.textContent = lines.join("\n");
}

// FCFS 按鈕
document.getElementById("fcfsBtn").addEventListener("click", function () {

    runSchedule("FCFS", fcfs);
});

// SJF 按鈕
document.getElementById("sjfBtn").addEventListener("click", function () {

    runSchedule("SJF", sjf);
});


// 繪製甘特圖
// 程式由 ChatGPT 協助撰寫
function drawGantt(timeline, chart = document.getElementById("gantt")) {

    // 清除舊的甘特圖
    chart.replaceChildren();

    // 設定程序顏色
    const colors = [
        "#bfdbfe",
        "#bbf7d0",
        "#fde68a",
        "#ddd6fe"
    ];

    // 逐一讀取排程結果
    for (const s of timeline) {

        // 建立新的 div 元素
        const block = document.createElement("div");

        // 套用 CSS 樣式
        block.className = "slot";

        // 顯示程序名稱
        block.textContent = s.id;

        // 計算執行時間長度
        const duration = s.end - s.start;

        // 每個時間單位占 40 像素
        block.style.width = duration * 40 + "px";

        // 設定開始與結束時間
        block.dataset.start = s.start;
        block.dataset.end = s.end;

        // 根據程序編號設定顏色
        if (s.id !== "閒置") {

            const index = Number(s.id.slice(1)) - 1;

            block.style.backgroundColor =
                colors[index % colors.length];
        }

        // 將區塊加入甘特圖
        chart.appendChild(block);
    }
}


// SJF（Shortest Job First）非搶佔式
// 原理參考 UIC CPU Scheduling 6.3.2
// https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/6_CPU_Scheduling.html
// 程式由 ChatGPT 協助撰寫
function sjf(list) {

    // 複製陣列，依照到達時間排序
    const pending = [...list].sort((a, b) => a.arrival - b.arrival);

    // 儲存排程結果
    const timeline = [];

    let time = 0;
    let totalWait = 0;

    // 只要還有程序尚未執行，就繼續排程
    while (pending.length > 0) {

        // 取得最早到達的程序時間
        const nextArrival = pending[0].arrival;

        // 判斷 CPU 是否閒置
        if (time < nextArrival) {

            timeline.push({
                id: "閒置",
                start: time,
                end: nextArrival
            });

            time = nextArrival;
        }

        // 假設第一個程序是最短的
        let best = 0;

        // 尋找已經到達且執行時間最短的程序
        for (let i = 1; i < pending.length; i++) {

            // 尚未到達就停止搜尋
            if (pending[i].arrival > time) {
                break;
            }

            // 找到執行時間更短的程序
            if (pending[i].burst < pending[best].burst) {
                best = i;
            }
        }

        // 取出選中的程序，並從陣列移除
        const p = pending.splice(best, 1)[0];

        // 計算各項時間
        const start = time;
        const end = start + p.burst;
        const wait = start - p.arrival;

        // 儲存排程結果
        timeline.push({
            id: p.id,
            start,
            end,
            wait
        });

        // 累加等待時間
        totalWait += wait;

        // 更新 CPU 時間
        time = end;
    }

    // 計算平均等待時間
    const average = list.length ? totalWait / list.length : 0;

    return { timeline, average };
}

// Round Robin（RR）循環排程法
// 原理參考 UIC CPU Scheduling 6.3.4
// https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/6_CPU_Scheduling.html
// 程式由 ChatGPT 協助撰寫
function roundRobin(list, quantum) {

    // 檢查時間片是否合法
    if (!Number.isSafeInteger(quantum) || quantum < 1) {
        throw new RangeError("時間片必須是正整數");
    }

    // 複製程序資料，新增剩餘執行時間
    const jobs = list.map(p => ({
        ...p,
        remaining: p.burst
    }));

    // 依照到達時間排序
    jobs.sort((a, b) => a.arrival - b.arrival);

    // 建立就緒佇列
    const ready = [];

    // 儲存排程結果
    const timeline = [];

    // 下一個尚未加入佇列的程序索引
    let next = 0;

    // CPU 目前時間
    let time = 0;

    // 總等待時間
    let totalWait = 0;

    // 將已經到達的程序加入佇列
    function addArrivals() {

        while (
            next < jobs.length &&
            jobs[next].arrival <= time
        ) {

            ready.push(jobs[next]);

            next++;
        }
    }

    // 還有程序尚未到達或尚未完成
    while (next < jobs.length || ready.length > 0) {

        // 如果就緒佇列是空的
        if (ready.length === 0) {

            const arrival = jobs[next].arrival;

            // 處理 CPU 閒置時間
            if (time < arrival) {

                timeline.push({
                    id: "閒置",
                    start: time,
                    end: arrival
                });

                time = arrival;
            }

            addArrivals();
        }

        // 取出佇列最前面的程序
        const p = ready.shift();

        // 記錄開始時間
        const start = time;

        // 計算這次實際執行多久
        const used = Math.min(quantum, p.remaining);

        // 更新 CPU 時間
        time += used;

        // 更新剩餘執行時間
        p.remaining -= used;

        // 建立這次執行的紀錄
        const segment = {
            id: p.id,
            start,
            end: time
        };

        // 加入執行期間新到達的程序
        addArrivals();

        // 判斷程序是否完成
        if (p.remaining > 0) {

            // 尚未完成，重新加入隊尾
            ready.push(p);

        } else {

            // 已完成，計算總等待時間
            segment.wait = time - p.arrival - p.burst;

            totalWait += segment.wait;
        }

        // 儲存本次執行結果
        timeline.push(segment);
    }

    // 計算平均等待時間
    const average = list.length ? totalWait / list.length : 0;

    return { timeline, average };
}

// RR 按鈕
document.getElementById("rrBtn").addEventListener("click", function () {

    // 取得時間片輸入框
    const input = document.getElementById("quantum");

    // 檢查 HTML 輸入限制
    if (!input.reportValidity()) {
        return;
    }

    // 取得時間片數值
    const q = input.valueAsNumber;

    // 確認時間片為正整數
    if (!Number.isSafeInteger(q) || q < 1) {

        alert("時間片必須是正整數");

        return;
    }

    // 執行 RR 排程
    runSchedule(
        "RR（q = " + q + "）",
        list => roundRobin(list, q)
    );
});

// 比較三種排程演算法
// 程式由 ChatGPT 協助撰寫
document.getElementById("compareBtn").addEventListener("click", function () {

    const output = document.getElementById("fcfsResult");

    const input = document.getElementById("quantum");

    // 檢查程序清單
    if (processes.length === 0) {

        output.textContent = "請先加入程序";

        drawGantt([]);

        return;
    }

    // 檢查時間片
    if (!input.reportValidity()) return;

    const q = input.valueAsNumber;

    if (!Number.isSafeInteger(q) || q < 1) {

        alert("時間片必須是正整數");

        return;
    }

    // 執行三種演算法
    const results = [
        { name: "FCFS", ...fcfs(processes) },
        { name: "SJF", ...sjf(processes) },
        { name: "RR（q = " + q + "）",
          ...roundRobin(processes, q) }
    ];

    // 找出最短平均等待時間
    const best = Math.min(...results.map(r => r.average));

    // 建立比較結果的容器
    const panel = document.createElement("div");

    document.getElementById("gantt").replaceChildren(panel);

    output.textContent =
        "★ 代表這組輸入中平均等待時間最短的排程";

    // 逐一顯示三種演算法
    for (const r of results) {

        // 建立標題
        const title = document.createElement("h3");

        title.textContent =
            r.name + "　平均等待時間 " + r.average.toFixed(2);

        // 標示最短等待時間
        if (r.average === best) {

            title.textContent += " ★";
        }

        // 建立甘特圖容器
        const row = document.createElement("div");

        row.className = "compare-row";

        // 加入標題與容器
        panel.append(title, row);

        // 繪製對應甘特圖
        drawGantt(r.timeline, row);
    }
});