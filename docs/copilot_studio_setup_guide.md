# Hướng dẫn cấu hình từng bước trên Microsoft Copilot Studio

Tài liệu này khớp trực tiếp với giao diện **Build** của Microsoft Copilot Studio (khung giữa: `Agent Name`, `Description`, `Instructions`; cột phải: `Model`, `Triggers`, `Skills`, `Tools`, `Knowledge`, `Connected agents`, `Computer use`, `Memory`).

---

## Nguyên tắc thiết lập bắt buộc

- **Thứ tự tạo:** Luôn tạo xong **5 Sub-agents (`S1` → `S5`)** trước, rồi mới tạo **Orchestrator** để gắn vào mục `Connected agents`.
- **Memory Policy:** Chỉ bật **`Memory = On`** ở `CREATIVE-O-Orchestrator`; tất cả Sub-agents để **`Memory = Off`** nhằm tránh xung đột ngữ cảnh giữa các dự án/file khác nhau.
- **Chống bịa đặt:** Xóa thẻ mặc định **`Search all websites`** ở toàn bộ Orchestrator và 5 Sub-agents để câu trả lời luôn bám sát dữ liệu người dùng cung cấp và tài liệu chuẩn DENSO.

---

## Bước 1: Tạo từng Sub-agent (`S1` → `S5`)

Lặp lại 8 bước sau cho từng thư mục từ `01_ppt_report/` đến `05_excel_design/`:

1. Bấm **Create / New Agent** → nhập **Agent Name** đúng theo `config_checklist.md` (ví dụ: `CREATIVE-S1-PPT-Report`).
2. **Description** (bấm icon cây bút cạnh tên Agent): Dán đoạn mô tả trong `config_checklist.md`. *Orchestrator dựa vào đây để quyết định chuyển việc.*
3. **Instructions** (khung giữa): Copy toàn bộ `instructions.md` dán vào ô Instructions (hoặc dùng nút **Upload**).
4. **Model** (cột phải): Để `Auto` (hoặc chọn model đa phương thức tốt nhất được cấp phép, đặc biệt quan trọng với `S4` khi đọc ảnh bản vẽ).
5. **Skills (+)**:
   - Với từng file trong `skills/*.md`, bấm `+` → đặt tên khớp tên file (`kebab-case`, ví dụ `design-slide-spec`) → dán nội dung vào.
6. **Knowledge (+)**:
   - **Xóa `Search all websites`** (bấm dấu `x`).
   - Mở `knowledge_templates/`, điền quy chuẩn màu sắc, mẫu báo cáo, bảng ký hiệu callout thực tế của phòng ban DENSO (lược bỏ dữ liệu mật nếu chưa phân quyền) rồi bấm `+` → **Upload file** hoặc kết nối **SharePoint**.
7. **Memory**: Chuyển sang **`Off`**.
8. Mở tab **Preview**, chạy các câu test mẫu trong `config_checklist.md` → đạt yêu cầu thì bấm **Save / Publish**.

---

## Bước 2: Tạo Orchestrator (Parent Agent)

1. Tạo Agent mới, đặt tên: `CREATIVE-O-Orchestrator`.
2. Dán `Description` từ `00_orchestrator/config_checklist.md`.
3. Dán `00_orchestrator/instructions.md` vào **Instructions**.
4. Thêm 3 file trong `00_orchestrator/skills/` vào **Skills (+)**:
   - `route-request`
   - `clarify-before-delegate`
   - `combine-excel-to-ppt`
5. Ở mục **Knowledge**: Xóa `Search all websites` và không gắn tài liệu nặng trực tiếp vào Orchestrator.
6. Ở mục **Connected agents (+)**: Thêm lần lượt cả 5 Sub-agents đã tạo ở Bước 1:
   - `CREATIVE-S1-PPT-Report`
   - `CREATIVE-S2-PPT-Manual`
   - `CREATIVE-S3-Deck-Reader`
   - `CREATIVE-S4-Drawing-Compare`
   - `CREATIVE-S5-Excel-Design`
7. Ở mục **Memory**: Bật **`On`** (giúp ghi nhớ phòng ban, ngôn ngữ mặc định Việt/Nhật/Anh, định dạng slide ưa thích của người dùng).
8. Kiểm thử trên tab **Preview**:
   - Chạy 5 bài test đơn lẻ (S1–S5).
   - Chạy ít nhất 2 bài test liên hoàn (ví dụ: *số liệu Excel → thiết kế chart ở S5 → dựng slide báo cáo ở S1*; hoặc *so sánh Rev A/B ở S4 → dựng slide tóm tắt thay đổi ở S1*).
9. Bấm **Publish** và chia sẻ thử nghiệm cho nhóm pilot trên Microsoft Teams.

---

## Lưu ý cho Giai đoạn 2 (Mở rộng `Tools`)
Ở mốc `v0.1-scaffold`, cột **Tools (+)** để trống; các agent xuất **Blueprint/Spec chuẩn** (bảng Markdown, Action Title, chỉ dẫn visual, Office Script/VBA) để người dùng áp dụng ngay. Khi đã test ổn định, có thể gắn thêm **Power Automate flows** hoặc **Office Scripts** vào `Tools (+)` để tự động đổ dữ liệu vào template `.pptx` / `.xlsx` trên SharePoint.
