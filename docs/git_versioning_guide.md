# Hướng dẫn Quản lý Phiên bản & Khôi phục Bản cũ (Git Versioning & Rollback)

Repo sử dụng **Git + Git Tag** để theo dõi mọi chỉnh sửa `Instructions`, `Skills`, và `Knowledge Templates`, giúp bạn luôn quay lại được bản chạy ổn định trước đó trên Copilot Studio nếu bản chỉnh sửa mới hoạt động kém hơn.

---

## 1. Quy ước mốc phiên bản (Git Tag)

| Tag | Ý nghĩa |
| :--- | :--- |
| `v0.1-scaffold` | Khởi tạo khung kiến trúc hoàn chỉnh (Orchestrator + S1–S5 + 18 Skills + Knowledge Templates) |
| `v0.2-pilot` | Tinh chỉnh sau đợt test thực tế đầu tiên trên tab `Preview` với slide/bản vẽ/Excel mẫu |
| `v0.3-tools` | Bổ sung thiết kế `Tools` (Power Automate flows / Office Scripts kết nối SharePoint) |
| `v1.0-prod` | Bản chính thức phát hành rộng rãi cho nhân viên văn phòng DENSO |

---

## 2. Kiểm tra lịch sử & các phiên bản đã chốt

```bash
# Xem danh sách tag và mô tả
git tag -l -n1

# Xem 20 commit gần nhất
git log --oneline -n 20
```

---

## 3. Khôi phục phiên bản cũ an toàn

### Cách A: Lấy lại đúng 1 file (khuyên dùng khi chỉ 1 skill/prompt bị tệ đi)
```bash
# Xem nội dung file ở mốc v0.1-scaffold
git show v0.1-scaffold:01_ppt_report/skills/design-slide-spec.md

# Khôi phục riêng file đó mà không ảnh hưởng các file khác
git checkout v0.1-scaffold -- 01_ppt_report/skills/design-slide-spec.md
git commit -m "revert: restore S1 design-slide-spec to v0.1-scaffold"
git push origin main
```

### Cách B: Hoàn tác (revert) 1 commit cụ thể (giữ nguyên lịch sử Git)
```bash
git revert <commit-hash>
git push origin main
```

### Cách C: So sánh thay đổi giữa bản hiện tại và bản mốc
```bash
git diff v0.1-scaffold HEAD -- 04_drawing_compare/
```

---

## 4. Quy trình thử nghiệm prompt mới trên nhánh riêng

```bash
# Tạo nhánh thử nghiệm trước khi sửa lớn
git checkout -b exp/tune-s4-drawing-diff

# Chỉnh sửa -> test trên tab Preview của Copilot Studio
git add .
git commit -m "exp: tighten missing-callout rules in S4 drawing-diff-matrix"

# Nếu kết quả tốt hơn -> gộp vào main và gắn tag mới
git checkout main
git merge exp/tune-s4-drawing-diff
git tag -a v0.2-pilot -m "Tuned S4 drawing diff rules after Preview test"
git push origin main --tags

# Nếu kết quả kém hơn -> bỏ nhánh thử nghiệm, giữ nguyên main
git checkout main
git branch -D exp/tune-s4-drawing-diff
```
