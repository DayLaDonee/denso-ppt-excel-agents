# Skill: visual-callout-guide

## 1. Khi nào dùng (Trigger / Scope)
Khi người dùng đã có danh sách các bước hướng dẫn và cần biết **chụp những ảnh nào, cắt khung ra sao, và gắn ký hiệu `[CALLOUT]` (khung đỏ, mũi tên, số tròn, che dữ liệu nhạy cảm)** ở vị trí nào trên PowerPoint để hình minh họa thật rõ ràng.

## 2. Thông tin cần hỏi (Inputs)
- Kịch bản các bước hướng dẫn (hoặc slide HDSD đang soạn).
- Môi trường chụp ảnh (màn hình phần mềm web/Excel/SAP hay ảnh chụp thực tế hiện trường).

## 3. Các bước xử lý (Steps)
1. Với từng slide, liệt kê chính xác số lượng ảnh cần chụp (ưu tiên 1 ảnh chính/slide, tránh nhồi 3–4 ảnh nhỏ khó nhìn).
2. Chỉ định rõ **vùng cần crop** (chỉ giữ vùng liên quan + 1 chút ngữ cảnh thanh menu để người đọc định vị được).
3. Gán ký hiệu `[CALLOUT]` theo chuẩn `callout_legend_template.csv`:
   - `① ② ③` (vòng tròn đỏ/xanh): Thứ tự bấm/thao tác.
   - `Khung viền đỏ (2.25pt)`: Vùng nút/ô bắt buộc thao tác.
   - `Khung nét đứt cam + ⚠️`: Điểm dễ nhầm / cần kiểm tra kỹ.
   - `Hộp làm mờ (Blur/Che)`: Dữ liệu thật nhạy cảm (mã nhân viên, mật khẩu, giá đơn vị, tên khách hàng).
4. Đưa ghi chú đặt tên file ảnh để dễ quản lý khi cập nhật phiên bản mới.

## 4. Mẫu kết quả (Output)
```markdown
### Danh sách ảnh cần chụp & Chỉ dẫn [CALLOUT]
| Slide | Mã ảnh gợi ý | Nội dung cần chụp & Vùng Crop | [CALLOUT] cần vẽ trên PowerPoint | Dữ liệu cần làm mờ (Bảo mật) |
| :---: | :--- | :--- | :--- | :--- |
| 2 | `img_s2_step1.png` | Màn hình trang chủ, crop sát thanh menu trên + nút Tạo mới | Vẽ **khung đỏ** quanh nút `Tạo mới` + đặt số tròn **①** góc trên trái khung | Che tên người dùng góc phải |
| 3 | `img_s3_step2.png` | Form nhập liệu, giữ nguyên tiêu đề form | Đặt **②** ở ô Mã vật tư, **③** ở nút Đính kèm; thêm **⚠️** cạnh ô Ngày hiệu lực | Che mã đơn hàng thực tế |
```
