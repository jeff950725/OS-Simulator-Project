# 作業系統互動模擬器（OS Simulator）

[點擊進入模擬器網站](https://jeff950725.github.io/OS-Simulator-Project/)

## 專題介紹

本專題透過互動式網頁，呈現作業系統中的三個重要概念，
幫助使用者理解不同演算法的運作方式。

## 專題內容

### Task 1：CPU Scheduling（CPU 排程）

#### 功能介紹

模擬不同 CPU 排程演算法的執行過程，
透過甘特圖及平均等待時間觀察各演算法的差異。

支援以下三種排程演算法。

- FCFS（First-Come, First-Served）先到先服務
- SJF（Shortest Job First）非搶佔式最短工作優先
- RR（Round Robin）循環排程

#### 操作方式

1. 輸入到達時間（Arrival Time）。
2. 輸入執行時間（Burst Time）。
3. 按下「加入清單」新增程序。
4. 重複上述步驟建立多個程序。
5. 選擇欲執行的排程演算法。
6. 使用 RR 時可自行設定時間片（Time Quantum）。
7. 查看甘特圖及平均等待時間。
8. 按下「清空清單」重新進行模擬。

#### 創意設計

- 使用不同顏色區分各個程序。
- 甘特圖區塊長度依照實際執行時間調整。
- 使用灰色區塊表示 CPU 閒置時間。
- 提供一鍵比較三種排程演算法的功能。
- 自動以星號標示平均等待時間最短的演算法。
- 支援多個演算法並列最佳的情況。

#### 測試紀錄

##### 測試一　比較不同排程演算法

Time Quantum = 2

| Process | Arrival Time | Burst Time |
|---|---:|---:|
| P1 | 2 | 5 |
| P2 | 0 | 3 |
| P3 | 3 | 2 |

| 演算法 | 預期平均等待時間 | 實際平均等待時間 |
|---|---:|---:|
| FCFS | 2.00 | 2.00 |
| SJF | 1.00 | 1.00 |
| RR | 2.33 | 2.33 |

測試結果符合預期。
SJF 優先執行已到達且執行時間較短的 P3，
因此在這組測試中具有最短的平均等待時間。

##### 測試二　CPU 閒置時間

Time Quantum = 2

| Process | Arrival Time | Burst Time |
|---|---:|---:|
| P1 | 2 | 5 |
| P2 | 0 | 3 |
| P3 | 10 | 4 |

| 演算法 | 預期平均等待時間 | 實際平均等待時間 |
|---|---:|---:|
| FCFS | 0.33 | 0.33 |
| SJF | 0.33 | 0.33 |
| RR | 1.00 | 1.00 |

測試結果符合預期。
由於 P3 在時間 10 才到達，
CPU 在時間 8 至 10 之間處於閒置狀態。
甘特圖能夠正確顯示該閒置區間。

#### AI 使用說明

使用 ChatGPT 協助理解排程演算法、撰寫程式、
設計網頁介面及檢查程式邏輯。

自行於 Visual Studio Code 整合程式碼，
輸入不同測試資料，並比較排程順序、
甘特圖及平均等待時間是否符合預期。

#### 參考來源

- [UIC CPU Scheduling](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/6_CPU_Scheduling.html)
  - 6.3.1 FCFS Scheduling
  - 6.3.2 SJF Scheduling
  - 6.3.4 Round Robin Scheduling
- [MDN JavaScript Array.sort()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
- [MDN JavaScript Array.splice()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice)
- [MDN JavaScript EventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)

### Task 2：Process Synchronization（程序同步）

#### 功能介紹

模擬兩個執行緒同時存取共享變數的過程，
透過手動控制執行順序，觀察競爭條件
（Race Condition）及更新遺失（Lost Update）問題。

提供兩種同步模式。

- No Lock（無鎖模式）
- Mutex（互斥鎖模式）

每個執行緒皆包含三個執行步驟。

| 指令 | 功能 |
|---|---|
| LOAD | 讀取共享變數至暫存器 |
| ADD | 將暫存值加一 |
| STORE | 將暫存值寫回共享變數 |

#### 操作方式

1. 選擇無鎖模式或互斥鎖模式。
2. 點擊執行緒 A 或 B 的按鈕。
3. 每次點擊執行一個步驟。
4. 觀察共享計數器及個別暫存值的變化。
5. 查看執行紀錄及最終結果。
6. 按下「重設」重新進行模擬。

互斥鎖模式下，等待中的執行緒須等到鎖釋放後，
再次點擊按鈕才能繼續執行。

#### 創意設計

- 使用不同顏色呈現執行緒狀態。
- 綠色卡片表示正在持有互斥鎖。
- 橘色卡片表示正在等待互斥鎖。
- 即時顯示互斥鎖持有者。
- 記錄每次操作及共享變數的變化。
- 自動判斷是否發生更新遺失。
- 使用紅色及綠色區分最終執行結果。

#### 測試紀錄

每組測試的 counter 初始值皆為 0。

##### 測試一　無鎖模式正常執行

- 同步模式：No Lock
- 操作順序：A → A → A → B → B → B
- 預期結果：counter = 2
- 實際結果：counter = 2

執行緒 A 完成寫回後，執行緒 B 才開始讀取，
因此兩次加一都能正確生效。

##### 測試二　重現更新遺失

- 同步模式：No Lock
- 操作順序：A → B → A → B → A → B
- 預期結果：counter = 1
- 實際結果：counter = 1

兩個執行緒皆讀取到初始值 0，
各自加一後又分別寫回 1，
導致其中一次更新遺失。

##### 測試三　使用互斥鎖

- 同步模式：Mutex
- 操作順序：A → B → A → A → B → B → B
- 預期結果：counter = 2
- 實際結果：counter = 2

執行緒 A 取得互斥鎖後，
執行緒 B 嘗試取得鎖時必須等待。

直到 A 完成 STORE 並釋放鎖後，
B 才能取得鎖並讀取更新後的數值，
因此成功避免更新遺失。

#### AI 使用說明

使用 ChatGPT 協助理解競爭條件、
更新遺失及互斥鎖的運作原理，
並協助撰寫程式、設計操作介面及檢查程式邏輯。

自行於 Visual Studio Code 整合及調整程式碼，
透過不同的執行順序進行測試，
觀察共享變數、暫存值及互斥鎖狀態的變化。

#### 參考來源

- [Operating Systems: Three Easy Pieces - Chapter 26](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf)
  - 26.4 The Heart Of The Problem: Uncontrolled Scheduling
  - 參考競爭條件及共享變數更新問題的原理。

- [Operating Systems: Three Easy Pieces - Chapter 28](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)
  - 28.1 Locks: The Basic Idea
  - 參考互斥鎖及臨界區的運作原理。

本模擬器依照上述原理設計，
未直接複製其他人的完整程式碼。

### Task 3：Page Replacement（頁面置換）

#### 功能介紹

模擬作業系統在有限記憶體空間下，
使用不同頁面置換演算法的執行過程，
觀察各演算法對缺頁次數及缺頁率的影響。

支援以下兩種頁面置換演算法。

- FIFO（First-In, First-Out）先進先出
- LRU（Least Recently Used）最近最少使用

使用者可以自行設定頁面參考序列（Reference String）
及頁框數量（Frame），並查看每次存取後的頁框內容。

#### 操作方式

1. 輸入頁面參考序列，各頁碼使用空格分隔。
2. 設定頁框數量，範圍為 1～10。
3. 選擇欲查看的頁面置換演算法。
4. 按下「執行模擬」。
5. 查看兩種演算法的命中次數、缺頁次數及缺頁率。
6. 使用上一步、下一步或自動播放查看執行過程。
7. 切換演算法，觀察相同步驟下的置換決策差異。

#### 演算法原理

##### FIFO（先進先出）

優先移除最早載入記憶體的頁面，
使用循環索引記錄下一個置換位置。
發生 Page Hit 時不改變置換順序。

##### LRU（最近最少使用）

記錄每個頁面最後一次被使用的時間，
當頁框已滿且發生缺頁時，
優先移除最久沒有被使用的頁面。

#### 創意設計

- 使用綠色表示 Page Hit（頁面命中）。
- 使用紅色表示 Page Fault（缺頁）。
- 使用黃色標示目前的執行位置。
- 提供上一步、下一步、自動播放、暫停及重播功能。
- 顯示每次存取的結果及頁面置換原因。
- 切換演算法時保留目前執行步數。
- 同時比較 FIFO 與 LRU 的執行結果。
- 自動計算缺頁率。
- 使用綠色卡片及星號標示缺頁率最低的演算法。
- 支援兩種演算法並列最佳的情況。
- 提供輸入資料檢查及錯誤提示。

#### 缺頁率計算

缺頁率 = Page Fault 次數 ÷ 總存取次數 × 100%

#### 測試紀錄

以下測試結果使用程式模擬驗證。

##### 測試一　LRU 缺頁率較低

- Reference String：1 2 1 3 1
- Frame 數量：2

| 演算法 | Page Hit | 預期 Page Fault | 實際 Page Fault | 缺頁率 |
|---|---:|---:|---:|---:|
| FIFO | 1 | 4 | 4 | 80.00% |
| LRU | 2 | 3 | 3 | 60.00% |

測試結果符合預期。

第 4 次存取頁面 3 時，FIFO 移除頁面 1，
LRU 則移除頁面 2。
由於下一次需要存取頁面 1，因此 LRU 少發生一次缺頁。

##### 測試二　FIFO 缺頁率較低

- Reference String：1 2 1 3 2
- Frame 數量：2

| 演算法 | Page Hit | 預期 Page Fault | 實際 Page Fault | 缺頁率 |
|---|---:|---:|---:|---:|
| FIFO | 2 | 3 | 3 | 60.00% |
| LRU | 1 | 4 | 4 | 80.00% |

測試結果符合預期。

第 4 次存取頁面 3 時，FIFO 保留了頁面 2，
因此最後一次存取頁面 2 時可以直接命中。
此案例說明不同的頁面參考序列會影響演算法的表現。

##### 測試三　兩種演算法結果相同

- Reference String：1 2 1 3
- Frame 數量：2

| 演算法 | Page Hit | 預期 Page Fault | 實際 Page Fault | 缺頁率 |
|---|---:|---:|---:|---:|
| FIFO | 1 | 3 | 3 | 75.00% |
| LRU | 1 | 3 | 3 | 75.00% |

測試結果符合預期。

雖然兩種演算法最後移除的頁面不同，
但缺頁次數相同，因此系統將兩者標示為並列最佳。

##### 測試四　增加頁框數量

- Reference String：7 0 1 2 0 3 0 4
- Frame 數量：3

| 演算法 | Page Hit | 預期 Page Fault | 實際 Page Fault | 缺頁率 |
|---|---:|---:|---:|---:|
| FIFO | 1 | 7 | 7 | 87.50% |
| LRU | 2 | 6 | 6 | 75.00% |

測試結果符合預期。

此案例用於驗證不同頁框數量下的執行結果，
以及頁碼 0 能否正常儲存及顯示。

#### AI 使用說明

使用 ChatGPT 協助理解 FIFO 與 LRU 演算法、
撰寫程式、設計視覺化介面及檢查程式邏輯。

自行於 Visual Studio Code 整合程式碼，
操作模擬器並觀察頁框變化及執行結果。

測試過程中發現，尚未按下執行模擬按鈕時，
切換演算法便會自動產生結果。

經過檢查後，在演算法切換事件中加入
timeline.length === 0 的判斷，
避免尚未執行模擬時提前產生結果，
同時保留執行後切換演算法及維持目前步數的功能。

#### 參考來源

- [Operating Systems: Three Easy Pieces - Chapter 22](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf)
  - 22.3 A Simple Policy: FIFO
  - 22.5 Using History: LRU
  - 參考頁面置換演算法及命中率、缺頁率的相關原理。

本模擬器依照上述原理設計，
未直接複製其他人的完整程式碼。

## 開發工具

- HTML
- CSS
- JavaScript
- Visual Studio Code
- GitHub Pages

## 開發進度

- [x] 建立 GitHub Repository
- [x] 建立網站首頁
- [x] 建立三個模擬器頁面
- [x] 發布 GitHub Pages
- [x] 實作 CPU 排程
- [x] 完成 CPU 排程測試
- [x] 實作程序同步
- [x] 完成程序同步測試
- [x] 實作頁面置換
- [x] 完成頁面置換測試
- [x] 完成功能測試
- [x] 完成專題說明
