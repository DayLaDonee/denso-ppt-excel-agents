# Agent Flow Blueprint: `S5-Format-Excel-Report`

> **Mục tiêu:** Cho phép `CREATIVE-S5-Excel-Design` **tự động mở file `.xlsx` trên SharePoint, định dạng bảng chuẩn DENSO, tô màu ô `NG`/`Cảnh báo`/`OK`** và trả về đường link file + số liệu thống kê thực tế ngay trong khung chat Copilot Studio.

---

## 1. Chuẩn bị 1 lần duy nhất trên SharePoint & Excel Web

1. Tạo thư mục lưu script dùng chung trên SharePoint của phòng ban, ví dụ:
   - Site: `https://<tenant>.sharepoint.com/sites/DENSO-Creative-AI`
   - Library / Folder: `/Shared Documents/00_Office_Scripts/`
2. Mở bất kỳ file Excel nào trên **Excel for the web** → chọn tab **Automate → New Script**.
3. Dán toàn bộ nội dung file `05_excel_design/tools/office_scripts/format_kpi_report.ts` vào trình soạn thảo.
4. Đổi tên script thành **`format_kpi_report`** → bấm **Save script** → chọn **Share / Save location** vào thư mục `/Shared Documents/00_Office_Scripts/` (để cả team dùng chung, không phụ thuộc OneDrive cá nhân).

---

## 2. Thiết kế Agent Flow trên Copilot Studio / Power Automate

Vào **Copilot Studio → Flows → New agent flow** (hoặc tạo Cloud Flow trong Solution), đặt tên: **`S5-Format-Excel-Report`**.

### Sơ đồ luồng (Flow Structure)
```mermaid
flowchart LR
    T["Trigger:<br/>When an agent calls the flow"] --> M["SharePoint:<br/>Get file metadata using path"]
    M --> R["Excel Online (Business):<br/>Run script from SharePoint library"]
    R --> O["Action:<br/>Respond to the agent"]
    R -.->|"Run after: Failed / Timed out"| E["Respond to the agent<br/>(Thông báo lỗi thân thiện)"]
```

### Bước A — Trigger: `When an agent calls the flow`
Khai báo đúng **4 tham số đầu vào (Inputs)** dạng `Text`:

| Tên biến Input | Kiểu | Bắt buộc | Mô tả hướng dẫn AI tự điền (`Description`) |
| :--- | :---: | :---: | :--- |
| `filePath` | Text | Có | Đường dẫn tương đối tới file Excel trong thư viện SharePoint (ví dụ: `/Shared Documents/KPI_Reports/T10_Line_Report.xlsx`) |
| `sheetName` | Text | Không | Tên sheet cần định dạng (mặc định: `Report`) |
| `statusColumnHeader` | Text | Không | Tên tiêu đề cột trạng thái cần tô màu (mặc định: `Status`) |
| `highlightKeyword` | Text | Không | Từ khóa cần tô đỏ cảnh báo (mặc định: `NG`) |

### Bước B — Action 1: `SharePoint → Get file metadata using path`
- **Site Address:** Chọn SharePoint Site chứa báo cáo (ví dụ: `DENSO-Creative-AI`).
- **File Path:** Chọn Dynamic content `filePath` từ Trigger.
- *Tác dụng:* Xác thực file tồn tại và lấy sẵn `Id` + `Path` để tạo đường link mở file trả về cho người dùng.

### Bước C — Action 2: `Excel Online (Business) → Run script from SharePoint library`
- **Location:** Chọn SharePoint Site của báo cáo.
- **Document Library:** `Documents` (`Shared Documents`).
- **File:** Chọn Dynamic content `Id` (hoặc `ItemId` / `Path`) từ Bước B.
- **Script Location:** Chọn SharePoint Site chứa script.
- **Script Library:** `Documents`.
- **Script:** Chọn file `format_kpi_report.osts` trong `/00_Office_Scripts/`.
- Sau khi chọn script, Power Automate tự hiện 3 ô tham số — gán biểu thức `coalesce(...)` để có giá trị mặc định an toàn:
  - `sheetName`: `if(empty(triggerBody()?['text_1']), 'Report', triggerBody()?['text_1'])` *(hoặc chọn trực tiếp Dynamic content `sheetName`)*
  - `statusColumnHeader`: `if(empty(triggerBody()?['text_2']), 'Status', triggerBody()?['text_2'])`
  - `highlightKeyword`: `if(empty(triggerBody()?['text_3']), 'NG', triggerBody()?['text_3'])`

### Bước D — Action 3: `Respond to the agent`
Khai báo **3 biến đầu ra (Outputs)** dạng `Text`:

| Tên Output | Giá trị gán |
| :--- | :--- |
| `status` | `SUCCESS` |
| `summaryJson` | Dynamic content **`result`** từ Bước C (`outputs('Run_script_from_SharePoint_library')?['body/result']`) |
| `fileWebUrl` | `concat('https://<tenant>.sharepoint.com/sites/DENSO-Creative-AI', outputs('Get_file_metadata_using_path')?['body/Path'])` |

### Bước E — Nhánh xử lý lỗi an toàn (Bắt buộc khuyến nghị)
- Tạo 1 nhánh song song sau Bước C → thêm **`Respond to the agent`** thứ 2.
- Vào **Settings → Run after** của nhánh này: chỉ tích **`Has failed`** và **`Has timed out`**.
- Trả về: `status = ERROR`, `summaryJson = "Không thể chạy Office Script. Hãy kiểm tra lại đường dẫn file, quyền truy cập hoặc đóng file nếu đang khóa chỉnh sửa."`, `fileWebUrl = ""`.
- Bấm **Save** và **Publish** flow.

---

## 3. Gắn vào `Tools (+)` trên Copilot Studio

1. Mở sub-agent **`CREATIVE-S5-Excel-Design`** → cột phải mục **Tools (+)** → bấm **Add a tool** → chọn tab **Flow**.
2. Chọn **`S5-Format-Excel-Report`** → bấm **Add and configure**.
3. Điền cấu hình:
   - **Name:** `S5-Format-Excel-Report`
   - **Description:** *"Tự động định dạng bảng báo cáo Excel (.xlsx) trên SharePoint (tô đậm tiêu đề, bật AutoFilter, autofit cột, tô màu trạng thái NG/Cảnh báo/OK) và trả về thống kê thực tế kèm link file."*
   - **Inputs:** Để **`Dynamically fill with AI`** cho cả 4 biến; ghi rõ ví dụ đường dẫn SharePoint cho biến `filePath`.
   - **Credentials / Connection:** Nên chọn **`End user credentials`** (chạy bằng quyền SharePoint của chính nhân viên đang chat để đảm bảo bảo mật phân quyền DENSO).
   - **Completion:** Chọn để AI tóm tắt lại kết quả `summaryJson` thành bảng gọn + gửi kèm link `fileWebUrl`.
4. Bấm **Save** → **Publish** lại `CREATIVE-S5-Excel-Design`.

---

## 4. Câu test trên tab Preview
> *"Format giúp mình file `/Shared Documents/KPI_Reports/Demo_Line_T10.xlsx`, sheet `Report`, cột trạng thái `Status`, tô đỏ các dòng `NG` rồi báo lại có bao nhiêu dòng NG."*
