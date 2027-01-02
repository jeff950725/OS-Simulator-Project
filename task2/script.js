// 原理參考：OSTEP 第 26.4 節
// https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf#page=9
// 範例程式由 ChatGPT 撰寫

const actions = ["LOAD", "ADD", "STORE"];

const log = document.getElementById("log");
const result = document.getElementById("result");

let counter;
let threads;

// 互斥鎖原理參考 OSTEP 第 28.1 節
// https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf
const mode = document.getElementById("mode");
const lockStatus = document.getElementById("lockStatus");

let owner = null;
let waitingThread = null;

mode.addEventListener("change", reset);

// 設定鎖的持有者
function setOwner(name) {

    owner = name;

    // 鎖釋放後，清除等待狀態
    if (owner === null) {
        waitingThread = null;
    }
    if (mode.value === "none") {
        lockStatus.textContent = "未啟用互斥鎖";
    }
    else if (owner === null) {
        lockStatus.textContent = "互斥鎖可用";
    }
    else {
        lockStatus.textContent =
            "執行緒 " + owner + " 持有鎖";
    }
}

// 初始化與重設
function reset() {
    counter = 0;
    setOwner(null);

    threads = {
        A: { step: 0, reg: null },
        B: { step: 0, reg: null }
    };

    log.replaceChildren();
    result.className = "";

    result.textContent =
        "每按一次，選定的執行緒就執行一步。";

    render();
}

// 執行一個步驟
function runStep(name) {

    const t = threads[name];

    if (t.step >= actions.length) return;

    const action = actions[t.step];
    const before = counter;

    // 讀取共享變數
    if (action === "LOAD") {

        // 檢查是否啟用互斥鎖
        if (mode.value === "mutex") {

            // 檢查其他執行緒是否持有鎖
            if (owner !== null && owner !== name) {

                const wait = document.createElement("li");
                wait.className = "wait";

                wait.textContent =
                    name + " 等待中，" + owner +
                    " 持有鎖，本次未執行 LOAD。";

                log.appendChild(wait);

                // 記錄正在等待的執行緒
                waitingThread = name;

                // 更新畫面
                render();

                return;
            }

            // 取得互斥鎖
            setOwner(name);
        }

        t.reg = counter;
    }

    // 暫存值加一
    else if (action === "ADD") {
        t.reg += 1;
    }

    // 寫回共享變數
    else if (action === "STORE") {
        counter = t.reg;

        // 釋放互斥鎖
        setOwner(null);
    }

    t.step += 1;

    // 新增執行紀錄
    const item = document.createElement("li");
    item.className = action.toLowerCase();

    item.textContent =
        name + " " + action +
        "　暫存值 " + t.reg +
        "，counter " + before + " → " + counter;

    log.appendChild(item);

    render();
}

// 更新畫面
function render() {

    document.getElementById("counter").textContent = counter;

    for (const name of ["A", "B"]) {

        const t = threads[name];

        document.getElementById("reg" + name).textContent =
            t.reg ?? "—";

        const button = document.getElementById("btn" + name);

        button.disabled = t.step === actions.length;

                // 取得卡片及狀態文字
        const card = document.getElementById("card" + name);
        const state = document.getElementById("state" + name);

        // 控制卡片顏色
        card.classList.toggle("holding", owner === name);

        card.classList.toggle("waiting", waitingThread === name);

        // 控制狀態文字
        if (button.disabled) {
            state.textContent = "已完成";
        }
        else if (owner === name) {
            state.textContent = "持有鎖";
        }
        else if (waitingThread === name) {
            state.textContent = "等待中";
        }
        else {
            state.textContent = t.step === 0 ? "就緒" : "執行中";
        }

        button.textContent = button.disabled
            ? name + " 已完成"
            : name + " 執行 " + actions[t.step];
    }

    // 判斷最後結果
    if (threads.A.step === actions.length &&
        threads.B.step === actions.length) {
        
        result.className = counter === 1 ? "lost" : "success";
        result.textContent = counter === 1
            ? "發生更新遺失（Lost Update）！A 和 B 都寫回了 1。"
            : "兩次加一都生效了，counter = 2。";
    }
}

// 按鈕事件
document.getElementById("btnA")
    .addEventListener("click", () => runStep("A"));

document.getElementById("btnB")
    .addEventListener("click", () => runStep("B"));

document.getElementById("resetBtn")
    .addEventListener("click", reset);

// 網頁開啟時初始化
reset();
