# Agent Flow Blueprint: `S1-Create-PPT-Draft-Pack`

> **Mục tiêu:** Cho phép `CREATIVE-S1-PPT-Report` tự động tạo **1 gói dựng slide hoàn chỉnh trên SharePoint** (thuần connector chuẩn Microsoft 365, **0 chi phí bản quyền bên thứ 3**):
> 1. Tự tạo thư mục báo cáo theo ngày `/02_PPT_Drafts/<YYYY-MM-DD>_<TenBaoCao>/`.
> 2. Tự nhân bản file template chuẩn **`DENSO_Report_Template_16x9.pptx`** (không bao giờ làm hỏng bản gốc).
> 3. Tự tạo **`01_Slide_Outline.doc`** (HTML UTF-8 gắn thẻ `<h1>`/`<h2>` chuẩn tiếng Việt/Nhật/Anh) để bấm **2 click** nhập thẳng toàn bộ slide vào template PowerPoint.
> 4. Tự tạo **`02_Slide_Blueprint.txt`** lưu đầy đủ `[VISUAL]` + `[SPEAKER NOTES]` (đọc tham chiếu hoặc nhập 1 click bằng macro tùy chọn `ppt_import_blueprint.bas`).

---

## 1. Chuẩn bị 1 lần duy nhất trên SharePoint

Tạo sẵn 2 thư mục trong cùng SharePoint Site (ví dụ `DENSO-Creative-AI`):
- `/Shared Documents/01_Templates/DENSO_Report_Template_16x9.pptx` *(upload 1 lần file mẫu PowerPoint 16:9 chính thức của phòng ban DENSO)*
- `/Shared Documents/02_PPT_Drafts/` *(thư mục chứa các gói slide nháp do Agent tự tạo)*

---

## 2. Thiết kế Agent Flow: `S1-Create-PPT-Draft-Pack`

Vào **Copilot Studio → Flows → New agent flow**, đặt tên **`S1-Create-PPT-Draft-Pack`**.

### Sơ đồ luồng (Flow Structure)
```mermaid
flowchart LR
    T["Trigger:<br/>When an agent calls the flow"] --> C["Compose:<br/>Chuẩn hóa tên thư mục"]
    C --> F["SharePoint:<br/>Create new folder"]
    F --> P["SharePoint:<br/>Copy file (.pptx template)"]
    P --> D["SharePoint:<br/>Create file (01_Slide_Outline.doc)"]
    D --> B["SharePoint:<br/>Create file (02_Slide_Blueprint.txt)"]
    B --> O["Respond to the agent<br/>(Trả 4 link SharePoint)"]
```

### Bước A — Trigger: `When an agent calls the flow`
Khai báo đúng **4 tham số đầu vào (Inputs)** dạng `Text`:

| Tên biến Input | Kiểu | Bắt buộc | Mô tả hướng dẫn AI tự điền (`Description`) |
| :--- | :---: | :---: | :--- |
| `reportName` | Text | Có | Tên ngắn báo cáo viết không dấu, nối bằng `_` (ví dụ: `BaoCao_KPI_T10`) |
| `department` | Text | Không | Tên phòng ban / nhóm lập báo cáo (mặc định: `DENSO`) |
| `outlineHtml` | Text | Có | Nội dung HTML gọn cho từng slide: mỗi Action Title bọc trong `<h1>...</h1>`, mỗi bullet chính bọc trong `<h2>...</h2>` (không dùng thẻ `<p>` thường vì PowerPoint sẽ bỏ qua) |
| `blueprintText` | Text | Có | Toàn bộ blueprint đầy đủ theo định dạng chuẩn khối `===SLIDE===`, `TITLE:`, `BULLET:`, `VISUAL:`, `NOTES:` |

### Bước B — Action 1: `Compose` (Đặt tên thư mục theo ngày, chống lỗi ký tự)
- **Inputs:**
  ```text
  @{concat(formatDateTime(utcNow(), 'yyyy-MM-dd'), '_', replace(replace(triggerBody()?['text'], ' ', '_'), '/', '-'))}
  ```
  *(Đổi tên action thành `Compose_FolderName` để dễ gọi ở các bước sau.)*

### Bước C — Action 2: `SharePoint → Create new folder`
- **Site Address:** Chọn SharePoint Site `DENSO-Creative-AI`.
- **List or Library:** `Documents` (`Shared Documents`).
- **Folder Path:** `concat('02_PPT_Drafts/', outputs('Compose_FolderName'))`

### Bước D — Action 3: `SharePoint → Copy file` (Nhân bản template `.pptx` DENSO)
- **Current Site Address:** `DENSO-Creative-AI`
- **File to Copy:** `/Shared Documents/01_Templates/DENSO_Report_Template_16x9.pptx`
- **Destination Site Address:** `DENSO-Creative-AI`
- **Destination Folder:** `concat('/Shared Documents/02_PPT_Drafts/', outputs('Compose_FolderName'))`
- **If another file is already there:** `Copy with a new name`

### Bước E — Action 4: `SharePoint → Create file` (Tạo `01_Slide_Outline.doc` chuẩn UTF-8)
- **Site Address:** `DENSO-Creative-AI`
- **Folder Path:** `concat('/Shared Documents/02_PPT_Drafts/', outputs('Compose_FolderName'))`
- **File Name:** `01_Slide_Outline.doc`
- **File Content:** Gói `outlineHtml` trong khung HTML có `<meta charset="UTF-8">` để hiển thị chuẩn 100% tiếng Việt & tiếng Nhật:
  ```html
  <!DOCTYPE html>
  <html><head><meta charset="UTF-8"><title>Slide Outline</title></head>
  <body>
  @{triggerBody()?['text_2']}
  </body></html>
  ```
  *(Thay `triggerBody()?['text_2']` bằng Dynamic content `outlineHtml` từ Trigger.)*

> **Tùy chọn nâng cấp (nếu DENSO có bản quyền Microsoft 365 Copilot & Word Online Business):**
> Có thể thay Bước E bằng action **`Word Online (Business) → Create a Microsoft Word document with the given content`** để xuất trực tiếp `.docx`, sau đó mở file `.pptx` vừa nhân bản và dùng **Copilot in PowerPoint → Create a presentation from file** chọn file `.docx` đó.

### Bước F — Action 5: `SharePoint → Create file` (Tạo `02_Slide_Blueprint.txt`)
- **Site Address:** `DENSO-Creative-AI`
- **Folder Path:** `concat('/Shared Documents/02_PPT_Drafts/', outputs('Compose_FolderName'))`
- **File Name:** `02_Slide_Blueprint.txt`
- **File Content:** Chọn Dynamic content `blueprintText` từ Trigger.

### Bước G — Action 6: `Respond to the agent`
Khai báo **4 biến đầu ra (Outputs)** dạng `Text`:

| Tên Output | Giá trị gán |
| :--- | :--- |
| `status` | `SUCCESS` |
| `folderUrl` | `concat('https://<tenant>.sharepoint.com/sites/DENSO-Creative-AI/Shared%20Documents/02_PPT_Drafts/', outputs('Compose_FolderName'))` |
| `pptxFileUrl` | Đường dẫn đầy đủ tới file `.pptx` vừa copy (lấy từ `Path` của Bước D) |
| `outlineFileUrl` | Đường dẫn đầy đủ tới `01_Slide_Outline.doc` (lấy từ `Path` của Bước E) |

*(Bổ sung thêm nhánh lỗi `Run after: Has failed / Has timed out` trả về `status = ERROR` kèm hướng dẫn kiểm tra đường dẫn template gốc.)*

---

## 3. Gắn vào `Tools (+)` trên Copilot Studio

1. Mở **`CREATIVE-S1-PPT-Report` → Tools (+) → Add a tool → Flow → `S1-Create-PPT-Draft-Pack`**.
2. **Description:** *"Tạo tự động thư mục gói slide nháp trên SharePoint gồm bản sao template PowerPoint chuẩn DENSO, file `01_Slide_Outline.doc` (nhập thẳng vào PowerPoint) và file `02_Slide_Blueprint.txt` (kèm Visual & Speaker Notes). Chỉ gọi sau khi người dùng đồng ý xuất gói slide."*
3. **Inputs:** Để **`Dynamically fill with AI`** cho cả 4 tham số.
4. **Credentials:** Chọn **`End user credentials`**.
5. **Save** → **Publish** lại `CREATIVE-S1-PPT-Report`.

---

## 4. Cách người dùng biến gói file thành Slide thật trong 10 giây

### Cách 1 — Không cần Macro (2 click chuẩn PowerPoint Desktop)
1. Mở file `.pptx` vừa được Agent tạo trong thư mục SharePoint (chọn **Open in Desktop App**).
2. Vào tab **`Home → New Slide → Slides from Outline...`** → chọn file **`01_Slide_Outline.doc`** (nhớ đóng file nếu đang mở bằng Word) → bấm **Insert**.
3. Toàn bộ `Action Title` (`<h1>`) và `Bullets` (`<h2>`) tự động đổ vào đúng **Slide Master chuẩn DENSO**. Người dùng chỉ cần mở kèm `02_Slide_Blueprint.txt` để dán thêm biểu đồ từ Excel.

### Cách 2 — Nhập 1 click cả `[VISUAL]` & `[SPEAKER NOTES]` (nếu IT cho phép Macro)
Sử dụng module VBA có sẵn tại `01_ppt_report/tools/ppt_import_blueprint.bas` để đọc trực tiếp `02_Slide_Blueprint.txt` (chuẩn UTF-8) và tạo đủ Tiêu đề + Nội dung + Khung ghi chú biểu đồ + Speaker Notes.
