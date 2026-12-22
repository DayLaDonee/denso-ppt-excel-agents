# Skill: compare-revisions

## 1. Khi nào dùng (Trigger / Scope)
Khi người dùng có **2 phiên bản (Rev cũ vs Rev mới)** của bản vẽ, bảng thông số, ghi chú kỹ thuật hoặc nội dung slide và muốn có **tóm tắt thay đổi nhanh** tách rõ Thêm / Xóa / Sửa.

## 2. Thông tin cần hỏi (Inputs)
- Phiên bản cũ (**Rev A / Before**) và phiên bản mới (**Rev B / After**) dưới dạng văn bản, bảng hoặc ảnh/PDF rõ nét.
- Phạm vi ưu tiên kiểm tra (nếu có: ví dụ chỉ kiểm tra kích thước & ghi chú, bỏ qua thay đổi định dạng chữ).

## 3. Các bước xử lý (Steps)
1. Xác nhận định danh 2 phiên bản (Mã bản vẽ / Tên tài liệu, Số Rev cũ vs Số Rev mới, Ngày hiệu lực — gắn `[CẦN XÁC NHẬN]` nếu không thấy).
2. Phân nhóm toàn bộ điểm khác biệt theo 3 nhóm bắt buộc:
   - **Thay đổi (Modified):** Cùng mục/vị trí nhưng giá trị hoặc nội dung khác.
   - **Thêm mới (Added):** Chỉ có ở bản mới.
   - **Xóa bỏ (Removed):** Chỉ có ở bản cũ.
3. Đưa các thay đổi có độ nhạy cảm cao (kích thước, dung sai, vật liệu, số lượng, điều kiện kiểm tra) lên đầu danh sách.
4. Liệt kê rõ vùng không đọc được hoặc ảnh quá mờ vào mục `Vùng cần kiểm tra lại bằng mắt`.

## 4. Mẫu kết quả (Output)
```markdown
## Tóm tắt So sánh Phiên bản: [Mã tài liệu / Bản vẽ]
- **Bản cũ:** `[Rev A]` | **Bản mới:** `[Rev B]`
- **Tổng quan:** Phát hiện `[X]` điểm sửa đổi, `[Y]` điểm thêm mới, `[Z]` điểm xóa bỏ.

### 1. Điểm thay đổi (Modified)
- **[Vị trí / Mục]:** `[Giá trị cũ]` → **`[Giá trị mới]`** *(Nhóm: Kích thước / Ghi chú / Cấu trúc)*

### 2. Điểm thêm mới (Added)
- **[Vị trí / Mục]:** Thêm `[Nội dung mới]`

### 3. Điểm xóa bỏ (Removed)
- **[Vị trí / Mục]:** Bỏ `[Nội dung cũ]`

### ⚠️ Vùng cần kỹ sư kiểm tra lại bằng mắt
- [Liệt kê vùng chữ nhỏ/mờ/bị che hoặc ghi "Không có vùng mờ đáng kể; vẫn khuyến nghị kỹ sư kiểm tra chéo trước khi ban hành."]
```
