# Skill: office-script-vba-helper

## 1. Khi nào dùng (Trigger / Scope)
Khi người dùng cần **tự động hóa thao tác lặp lại trên Excel** (định dạng bảng báo cáo chuẩn, tô màu điều kiện, dọn dòng trống, tách/gộp nhiều sheet, chuẩn bị bảng sẵn sàng copy sang slide) bằng **Office Script (TypeScript — chạy được trên Excel Web & Power Automate)** hoặc **VBA Macro (chạy trên Excel Desktop)**.

## 2. Thông tin cần hỏi (Inputs)
- Mô tả ngắn thao tác đang phải bấm tay lặp lại.
- Tên Sheet, vùng ô hoặc tên cột liên quan (nếu chưa có → ghi rõ `[GIẢ ĐỊNH]` và đánh dấu dòng cần sửa trong code).
- Môi trường chạy ưu tiên: **Office Script** (khuyến nghị cho Microsoft 365 / Power Automate) hay **VBA Macro** (`.xlsm` trên máy tính).

## 3. Các bước xử lý (Steps)
1. Chọn ngôn ngữ phù hợp (mặc định viết **Office Script** nếu dùng Microsoft 365, hoặc **VBA** nếu người dùng yêu cầu rõ / cần chạy offline trên Excel Desktop).
2. Viết đoạn `[CODE]` sạch, có chú thích tiếng Việt tại các biến cấu hình ở đầu script (`SHEET_NAME`, `STATUS_COL`...) để người dùng đổi tên dễ dàng mà không cần hiểu sâu lập trình.
3. **Bắt buộc an toàn dữ liệu:** Không viết lệnh xóa vĩnh viễn sheet/dữ liệu gốc khi chưa cảnh báo; luôn nhắc sao lưu file thử nghiệm trước khi chạy lần đầu.
4. Cung cấp đúng **3 bước dán & chạy** cực ngắn trên giao diện Excel.

## 4. Mẫu kết quả (Output)
```markdown
## Mã tự động hóa Excel [CODE]: [Tên tác vụ]
- **Loại mã:** `Office Script (TypeScript)` / `VBA Macro`
- **Giả định cấu hình:** Sheet `[Report]`, cột trạng thái `[Cột E]` *(chỉnh ở phần `CẤU HÌNH` đầu mã nếu khác)*

```typescript
// === CẤU HÌNH (Chỉnh tên sheet / cột tại đây) ===
const SHEET_NAME = "Report";
const TARGET_KEYWORD = "NG";

function main(workbook: ExcelScript.Workbook) {
  const sheet = workbook.getWorksheet(SHEET_NAME);
  if (!sheet) {
    console.log(`Không tìm thấy sheet: ${SHEET_NAME}`);
    return;
  }
  // ... (code gọn, an toàn, có comment từng khối)
}
```

### Hướng dẫn chạy nhanh trong 3 bước
1. **Sao lưu 1 bản copy của file Excel** để thử nghiệm an toàn.
2. Mở tab **Automate → New Script** (với Office Script) hoặc bấm **`Alt + F11` → Insert → Module** (với VBA), dán toàn bộ mã trên vào.
3. Chỉnh tên sheet/cột ở mục `CẤU HÌNH` (nếu cần) rồi bấm **Run** (hoặc `F5`).
```
