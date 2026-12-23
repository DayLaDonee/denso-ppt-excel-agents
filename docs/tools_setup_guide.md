# Hướng dẫn Bật Tự động hóa (`Tools (+)` & `Triggers (+)`) — Đợt 1: S5 & S1

Tài liệu này hướng dẫn từng bước kết nối **Power Automate Agent Flows + Office Scripts + SharePoint** cho 2 Sub-agents mang lại hiệu quả tức thì nhất (**S5 Excel** và **S1 PowerPoint**), hoàn toàn không cần backend riêng hay connector trả phí bên thứ 3.

---

## 1. Kiến trúc thư mục chuẩn trên SharePoint (Tạo 1 lần)

Tạo 1 thư viện hoặc dùng thư viện `Shared Documents` trên SharePoint Site của phòng ban (ví dụ: `DENSO-Creative-AI`):

```text
Shared Documents/
├── 00_Office_Scripts/
│   ├── format_kpi_report.osts          # Lưu từ 05_excel_design/tools/office_scripts/format_kpi_report.ts
│   └── extract_kpi_snapshot.osts       # Lưu từ 05_excel_design/tools/office_scripts/extract_kpi_snapshot.ts
├── 01_Templates/
│   └── DENSO_Report_Template_16x9.pptx # File mẫu PowerPoint chính thức của DENSO
├── 02_PPT_Drafts/                      # S1 tự tạo thư mục con theo ngày tại đây
└── 03_KPI_Reports/                     # Thư mục đặt file .xlsx báo cáo của phòng ban
```

---

## 2. Thứ tự triển khai 3 Agent Flows (Tổng thời gian ~30–45 phút)

```mermaid
flowchart LR
    B1["Bước 1: Lưu 2 Office Scripts (.osts)<br/>vào 00_Office_Scripts/"] --> B2["Bước 2: Tạo & Publish 2 Flows cho S5<br/>(Format + Extract KPI)"]
    B2 --> B3["Bước 3: Tạo & Publish Flow cho S1<br/>(Create PPT Draft Pack)"]
    B3 --> B4["Bước 4: Gắn vào Tools (+) của S5 & S1<br/>rồi test liên hoàn qua Orchestrator"]
```

| Thứ tự | Agent đích | Tên Tool (Agent Flow) | Tài liệu chi tiết từng bước |
| :---: | :--- | :--- | :--- |
| 1 | `CREATIVE-S5-Excel-Design` | `S5-Format-Excel-Report` | `05_excel_design/tools/flow_format_excel_report.md` |
| 2 | `CREATIVE-S5-Excel-Design` | `S5-Extract-Excel-KPI` | `05_excel_design/tools/flow_extract_excel_kpi.md` |
| 3 | `CREATIVE-S1-PPT-Report` | `S1-Create-PPT-Draft-Pack` | `01_ppt_report/tools/flow_create_ppt_draft_pack.md` |

---

## 3. Quy tắc bảo mật & chống lỗi khi cấu hình trên Copilot Studio

1. **Bắt buộc dùng Trigger & Action chuẩn của Agent Flow:**
   - Mở đầu: **`When an agent calls the flow`**
   - Kết thúc: **`Respond to the agent`** (phải phản hồi dưới **100 giây**; 3 flow trên đều chạy trong 3–12 giây).
   - Phải bấm **Publish** flow thì mới hiện trong danh sách `Tools (+) → Add a tool → Flow`.
2. **Phân quyền an toàn (`End user credentials`):**
   - Chọn **`End user credentials`** khi gắn Tool để flow chạy bằng quyền SharePoint của chính nhân viên đang chat (ai không có quyền xem file mật của phòng khác sẽ không đọc/sửa được).
3. **Cập nhật lại `Instructions` của S1 & S5:**
   - Copy lại bản mới của `01_ppt_report/instructions.md`, `05_excel_design/instructions.md` và skill `00_orchestrator/skills/combine-excel-to-ppt.md` lên Copilot Studio để Agent biết chính xác khi nào được gọi Tool.

---

## 4. (Tùy chọn) Tự động chạy định kỳ bằng `Triggers (+)`

Sau khi 3 Tool chạy ổn định qua chat, có thể bật lịch tự động sáng thứ 2 hàng tuần (ví dụ **07:30 sáng**):
1. Vào **`CREATIVE-O-Orchestrator` → Triggers (+) → Add trigger → `Recurrence`**.
2. Đặt lịch: `Frequency = Week`, `Interval = 1`, `On these days = Monday`, `At these hours = 7`, `At these minutes = 30`, `Time zone = (UTC+07:00) Bangkok, Hanoi, Jakarta`.
3. Ở phần **Prompt gửi cho Agent mỗi lần trigger chạy**, điền cố định:
   > *"Chạy `S5-Format-Excel-Report` và `S5-Extract-Excel-KPI` cho file `/Shared Documents/03_KPI_Reports/Weekly_KPI.xlsx` (sheet `Report`), sau đó chuyển sang S1 tạo gói slide báo cáo tuần `Weekly_KPI_Report` trên SharePoint bằng `S1-Create-PPT-Draft-Pack`."*
4. *(Tùy chọn)* Gắn thêm 1 bước gửi link thư mục vừa tạo lên kênh **Microsoft Teams** của nhóm để mở máy thứ 2 là có sẵn file!
