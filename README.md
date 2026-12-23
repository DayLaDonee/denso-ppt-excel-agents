# DENSO Creative PowerPoint & Excel Multi-Agent System (Microsoft Copilot Studio)

Kho lưu trữ thiết kế **Hệ thống AI đa tác nhân (1 Orchestrator + 5 Sub-agents)** chuyên giải quyết các tác vụ sáng tạo, trực quan hóa và kiểm duyệt trên **Microsoft PowerPoint & Excel** tại **DENSO**, triển khai thuần giao diện kéo-thả / bấm nút trên **Microsoft Copilot Studio**.

> **Single Source of Truth:** Repo này lưu toàn bộ `Instructions`, `Skills` (18 skills chuẩn 4 phần), `Knowledge Templates`, `Config Checklists` và tài liệu quản lý phiên bản Git để copy/upload trực tiếp vào Copilot Studio và dễ dàng rollback khi cần.

---

## 1. Sơ đồ hệ thống (Architecture Tree)

```mermaid
flowchart TD
    Root["<b>CREATIVE-O-Orchestrator</b><br/>(Bộ điều phối trung tâm<br/>Memory: On | Web Search: Off)"]

    Root --> S1["<b>S1. PPT Report</b><br/>Slide báo cáo"]
    Root --> S2["<b>S2. PPT Manual</b><br/>Slide HDSD / SOP"]
    Root --> S3["<b>S3. Deck Reader</b><br/>Đọc & review slide"]
    Root --> S4["<b>S4. Drawing Compare</b><br/>So sánh bản vẽ / Rev"]
    Root --> S5["<b>S5. Excel Design</b><br/>Dashboard & tự động hóa"]

    S1 --> S1a["build-storyline"]
    S1 --> S1b["design-slide-spec"]
    S1 --> S1c["rewrite-executive-deck"]

    S2 --> S2a["step-by-step-manual"]
    S2 --> S2b["visual-callout-guide"]
    S2 --> S2c["quick-reference-card"]

    S3 --> S3a["summarize-deck"]
    S3 --> S3b["extract-kpi-actions"]
    S3 --> S3c["review-logic-clarity"]

    S4 --> S4a["compare-revisions"]
    S4 --> S4b["drawing-diff-matrix"]
    S4 --> S4c["impact-check"]

    S5 --> S5a["design-dashboard-layout"]
    S5 --> S5b["visual-chart-spec"]
    S5 --> S5c["office-script-vba-helper"]
```

---

## 2. Cấu trúc thư mục

| Thư mục / File | Vai trò |
| :--- | :--- |
| `docs/copilot_studio_setup_guide.md` | Hướng dẫn từng bước bấm nút tạo Orchestrator & 5 Sub-agents trên Copilot Studio |
| `docs/tools_setup_guide.md` | Hướng dẫn bật tự động hóa `Tools (+)` (Power Automate Agent Flows + Office Scripts) & `Triggers (+)` cho S5 & S1 |
| `docs/git_versioning_guide.md` | Hướng dẫn gắn Git Tag, so sánh diff và khôi phục phiên bản cũ (rollback) |
| `docs/output_standards.md` | Quy chuẩn định dạng đầu ra dùng chung (Action Title, nhãn vùng `[VISUAL]`/`[CALLOUT]`, quy tắc chống bịa) |
| `00_orchestrator/` | **Parent Agent** (`CREATIVE-O-Orchestrator`) — định tuyến, làm rõ ngữ cảnh & ghép luồng Excel ↔ PPT |
| `01_ppt_report/` | **S1** (`CREATIVE-S1-PPT-Report`) — dựng slide báo cáo + `tools/` (`S1-Create-PPT-Draft-Pack` & macro VBA tùy chọn) |
| `02_ppt_manual/` | **S2** (`CREATIVE-S2-PPT-Manual`) — dựng slide hướng dẫn sử dụng, chỉ dẫn ảnh/callout, tạo 1-page cheat sheet |
| `03_deck_reader/` | **S3** (`CREATIVE-S3-Deck-Reader`) — tóm tắt slide dài, trích xuất KPI & Action Items, phản biện logic/mật độ chữ |
| `04_drawing_compare/` | **S4** (`CREATIVE-S4-Drawing-Compare`) — so sánh 2 phiên bản bản vẽ/slide (Rev A vs Rev B), lập bảng Diff & đánh giá tác động |
| `05_excel_design/` | **S5** (`CREATIVE-S5-Excel-Design`) — thiết kế Dashboard KPI + `tools/` (2 Office Scripts `.ts` & 2 Agent Flows chạy trực tiếp trên Excel) |

---

## 3. Quy trình triển khai nhanh

1. Đọc [Hướng dẫn bấm nút trên Copilot Studio](docs/copilot_studio_setup_guide.md) và [Quy chuẩn đầu ra](docs/output_standards.md).
2. Tạo trước **5 Sub-agents** (`01_ppt_report/` → `05_excel_design/`):
   - Copy `instructions.md` dán vào khung **Instructions** (hoặc bấm **Upload**).
   - Tạo đủ 3 mục trong `skills/` vào cột **Skills (+)**.
   - Điền quy chuẩn thực tế của DENSO vào `knowledge_templates/` rồi upload vào **Knowledge (+)**.
   - Tắt **`Search all websites`** và để **`Memory = Off`** ở toàn bộ Sub-agents.
3. Tạo **Orchestrator** (`00_orchestrator/`):
   - Dán `instructions.md`, thêm 3 `skills/`, tắt **`Search all websites`**, bật **`Memory = On`**.
   - Vào **Connected agents (+)** gắn cả 5 Sub-agents vừa tạo.
4. Bật lớp **tự động hóa (`Tools (+)`) cho S5 & S1** theo [Hướng dẫn cấu hình Tools & Triggers](docs/tools_setup_guide.md).
5. Kiểm thử bằng bộ câu test trong từng `config_checklist.md` trên tab **Preview**, sau đó bấm **Publish**.

---

## 4. Lịch sử phiên bản (Releases / Tags)

- `v0.1-scaffold`: Khởi tạo khung kiến trúc hoàn chỉnh (1 Orchestrator + 5 Sub-agents, 18 Skills chuẩn 4 phần, bộ Knowledge Templates & tài liệu triển khai).
- `v0.2-tools-s1-s5`: Bổ sung lớp tự động hóa Đợt 1 cho **S5 (Excel)** và **S1 (PowerPoint)** gồm 2 Office Scripts, 3 Power Automate Agent Flows (`S5-Format-Excel-Report`, `S5-Extract-Excel-KPI`, `S1-Create-PPT-Draft-Pack`), macro VBA tùy chọn và hướng dẫn bật `Tools (+)` / `Triggers (+)`.
