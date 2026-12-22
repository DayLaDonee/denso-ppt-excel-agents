# Skill: step-by-step-manual

## 1. Khi nào dùng (Trigger / Scope)
Khi người dùng cần tạo **bộ slide hướng dẫn sử dụng (HDSD), tài liệu đào tạo hoặc SOP trực quan** cho phần mềm, quy trình văn phòng hoặc thao tác thiết bị.

## 2. Thông tin cần hỏi (Inputs)
- Đối tượng người đọc (nhân viên mới chưa biết gì, hay người đã quen hệ thống chỉ cần cập nhật bước mới).
- Danh sách các bước thao tác thô (hoặc ghi chú/quy trình hiện có).
- Điều kiện tiên quyết (tài khoản, quyền truy cập, công cụ cần chuẩn bị) và điểm dễ thao tác sai (nếu có).

## 3. Các bước xử lý (Steps)
1. Thiết kế **Slide 1 (Tổng quan & Chuẩn bị):** Mục đích, điều kiện tiên quyết, sơ đồ dòng chảy (Flow 3–5 chặng lớn).
2. Chia các bước chi tiết vào các slide tiếp theo (**tối đa 3 bước con / 1 slide** để chừa ≥ 60% diện tích cho ảnh minh họa).
3. Với mỗi bước, viết rõ theo cấu trúc 3 thành phần: **Thao tác cụ thể** → **Kết quả thấy được (Check)** → **Lưu ý chống sai (nếu có)**.
4. Kết thúc bằng **Slide cuối (Lỗi hay gặp & Liên hệ hỗ trợ):** Bảng `Triệu chứng | Nguyên nhân | Cách xử lý nhanh`.
5. Gắn `[CẦN XÁC NHẬN]` cho mọi tên menu/nút bấm/đầu mối hỗ trợ chưa có trong dữ liệu người dùng.

## 4. Mẫu kết quả (Output)
```markdown
### Slide 1: Tổng quan & Chuẩn bị
- **[LAYOUT]:** Thanh quy trình ngang (4 bước lớn) + hộp Điều kiện tiên quyết
- **Mục tiêu:** [1 câu ngắn]
- **Cần chuẩn bị:** [Tài khoản / File mẫu / Quyền truy cập — `[CẦN XÁC NHẬN]` nếu thiếu]

### Slide [N]: Bước [X] — [Tên bước ngắn gọn]
- **[LAYOUT]:** Trái 60% Ảnh chụp màn hình có số tròn ①②③ | Phải 40% Bảng thao tác

| Thứ tự | Thao tác thực hiện | Kết quả mong đợi (Tự kiểm tra) |
| :---: | :--- | :--- |
| ① | Bấm nút **[Tên nút]** tại góc [vị trí] | Mở ra hộp thoại [Tên hộp thoại] |
| ② | Nhập **[Trường dữ liệu]** theo định dạng `...` | Ô không báo viền đỏ |
| ③ | Bấm **[Xác nhận / Gửi]** | Hiện thông báo xanh *"Đã lưu thành công"* |

- **⚠️ Lưu ý chống sai (NG/OK):** [1 dòng cảnh báo lỗi phổ biến nhất ở bước này]
```
