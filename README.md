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

- 無鎖模式
- Mutex 互斥鎖模式

### Task 3：Page Replacement（頁面置換）

- FIFO（先進先出）
- LRU（最近最少使用）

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
- [ ] 實作程序同步
- [ ] 實作頁面置換
- [ ] 完成功能測試
- [ ] 完成專題說明
