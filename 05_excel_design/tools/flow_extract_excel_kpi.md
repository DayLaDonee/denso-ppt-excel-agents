# Agent Flow Blueprint: `S5-Extract-Excel-KPI`

> **Mục tiêu:** Cho phép `CREATIVE-S5-Excel-Design` **đọc số liệu KPI thực tế và Top dòng lỗi (NG/Delay) từ file `.xlsx` trên SharePoint** dưới dạng JSON gọn nhẹ — vừa giúp S5 gợi ý biểu đồ đúng dữ liệu thật, vừa đóng vai trò **cầu nối tự động sang `CREATIVE-S1-PPT-Report`** để dựng slide báo cáo mà không cần copy-paste tay.

---

## 1. Chuẩn bị Office Script trên SharePoint (1 lần duy nhất)

1. Mở **Excel for the web → Automate → New Script**.
2. Dán toàn bộ nội dung file `05_excel_design/tools/office_scripts/extract_kpi_snapshot.ts`.
3. Lưu tên **`extract_kpi_snapshot`** vào cùng thư mục SharePoint dùng chung: `/Shared Documents/00_Office_Scripts/`.

---

## 2. Thiết kế Agent Flow: `S5-Extract-Excel-KPI`

```mermaid
flowchart LR
    T["Trigger:<br/>When an agent calls the flow"] --> M["SharePoint:<br/>Get file metadata using path"]
    M --> R["Excel Online (Business):<br/>Run script (extract_kpi_snapshot)"]
    R --> O["Respond to the agent<br/>(kpiJson + fileWebUrl)"]
```

### Bước A — Trigger: `When an agent calls the flow`
| Tên biến Input | Kiểu | Bắt buộc | Mô tả hướng dẫn AI tự điền |
| :--- | :---: | :---: | :--- |
| `filePath` | Text | Có | Đường dẫn tương đối tới file Excel trong SharePoint (ví dụ: `/Shared Documents/KPI_Reports/T10_Line_Report.xlsx`) |
| `sheetName` | Text | Không | Tên sheet cần đọc KPI (mặc định: `Report`) |
| `statusColumnHeader` | Text | Không | Tên cột trạng thái để đếm NG/OK và lọc Top dòng lỗi (mặc định: `Status`) |
| `maxAnomalyRows` | Number | Không | Số dòng bất thường tối đa cần trích xuất (mặc định: `5`, tối đa `10`) |

### Bước B — Action 1: `SharePoint → Get file metadata using path`
- **Site Address:** Chọn SharePoint Site chứa báo cáo.
- **File Path:** `filePath` từ Trigger.

### Bước C — Action 2: `Excel Online (Business) → Run script from SharePoint library`
- **File:** `Id` từ Bước B.
- **Script:** `extract_kpi_snapshot.osts` trong `/Shared Documents/00_Office_Scripts/`.
- Truyền 3 tham số `sheetName`, `statusColumnHeader`, `maxAnomalyRows` (gán mặc định `'Report'`, `'Status'`, `5` nếu trống).

### Bước D — Action 3: `Respond to the agent`
| Tên Output | Giá trị gán |
| :--- | :--- |
| `status` | `SUCCESS` |
| `kpiJson` | Dynamic content **`result`** từ Bước C |
| `fileWebUrl` | Đường dẫn đầy đủ mở file trên SharePoint |

*(Thiết lập thêm nhánh lỗi `Run after: Has failed / Has timed out` tương tự `S5-Format-Excel-Report`.)*

---

## 3. Gắn vào `Tools (+)` trên Copilot Studio

1. Mở **`CREATIVE-S5-Excel-Design` → Tools (+) → Add a tool → Flow → `S5-Extract-Excel-KPI`**.
2. **Description:** *"Đọc và tóm tắt số liệu KPI thực tế (tổng, trung bình, min/max các cột số, số lượng NG/OK và Top dòng lỗi) từ file Excel (.xlsx) trên SharePoint để phân tích hoặc chuyển sang S1 tạo slide báo cáo."*
3. **Credentials:** Chọn **`End user credentials`**.
4. **Save** và **Publish**.

---

## 4. Kịch bản liên hoàn tự động (`S5 → S1`)
Khi gắn xong Flow này ở **S5** và Flow `S1-Create-PPT-Draft-Pack` ở **S1**, người dùng chỉ cần chat 1 câu với **`CREATIVE-O-Orchestrator`**:
> *"Đọc số liệu thật từ `/Shared Documents/KPI_Reports/T10_Line_Report.xlsx` (sheet `Report`), chọn loại biểu đồ phù hợp nhất rồi tự tạo luôn gói slide nháp báo cáo tháng 10 vào thư mục SharePoint cho mình."*

Orchestrator sẽ tự gọi **`S5` (chạy `S5-Extract-Excel-KPI`)** → nhận số liệu thật → đẩy sang **`S1` (dựng slide + chạy `S1-Create-PPT-Draft-Pack`)** → trả về link thư mục chứa sẵn template `.pptx` + file outline nhập slide!
