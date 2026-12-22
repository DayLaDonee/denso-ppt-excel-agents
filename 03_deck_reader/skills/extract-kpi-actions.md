# Skill: extract-kpi-actions

## 1. Khi nào dùng (Trigger / Scope)
Khi người dùng cần **gom toàn bộ số liệu KPI và các đầu việc hành động (Action Items)** nằm rải rác trên nhiều slide khác nhau thành 2 bảng có cấu trúc chuẩn, dễ copy sang Excel hoặc biên bản họp.

## 2. Thông tin cần hỏi (Inputs)
- Nội dung bộ slide hoặc file đính kèm.
- Trọng tâm lọc (tùy chọn: chỉ lấy KPI của 1 phòng ban/dây chuyền cụ thể, hoặc lấy toàn bộ).

## 3. Các bước xử lý (Steps)
1. Quét từng slide để trích xuất mọi chỉ số định lượng (mục tiêu, thực tế, tỷ lệ %, chênh lệch, kỳ đo) và ghi đúng số slide nguồn.
2. Quét mọi cam kết, hạng mục cần thực hiện, người phụ trách (PIC) và mốc thời gian (Deadline).
3. Không suy diễn hay tự tính lại số nếu thiếu đơn vị/cơ sở; thiếu PIC hoặc Deadline phải ghi rõ `[CẦN XÁC NHẬN]`.
4. Kiểm tra nhanh xem có chỉ số nào xuất hiện ở 2 slide với 2 con số khác nhau không; nếu có, gắn cảnh báo ngay dưới bảng.

## 4. Mẫu kết quả (Output)
```markdown
### 1. Bảng KPI trích xuất
| Chỉ số KPI | Kỳ đo | Mục tiêu (Plan) | Thực tế (Actual) | Xu hướng / Trạng thái | Nguồn |
| :--- | :--- | :---: | :---: | :--- | :---: |
| [Tên KPI 1] | [Tháng/Quý] | [Số] | [Số] | [Đạt / Chưa đạt / Tăng-Giảm] | Slide [X] |
| [Tên KPI 2] | [Tháng/Quý] | `[CẦN XÁC NHẬN]` | [Số] | [Trạng thái] | Slide [Y] |

### 2. Bảng Action Items
| STT | Hạng mục công việc | PIC (Người phụ trách) | Deadline | Trạng thái / Ghi chú | Nguồn |
| :---: | :--- | :--- | :---: | :--- | :---: |
| 1 | [Việc cụ thể] | [Tên / Phòng ban] | [YYYY-MM-DD] | [Ghi chú] | Slide [X] |
| 2 | [Việc cụ thể] | `[CẦN XÁC NHẬN]` | `[CẦN XÁC NHẬN]` | Thiếu thông tin trên slide | Slide [Y] |

### Lưu ý kiểm tra chéo
- [Ghi nhận nếu có số liệu mâu thuẫn giữa các slide, hoặc ghi "Không phát hiện số liệu mâu thuẫn."]
```
