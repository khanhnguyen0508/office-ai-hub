# 📘 Quy Chuẩn Phát Triển & Đóng Góp Mã Nguồn - OfficeAI Hub

Tài liệu này hướng dẫn toàn bộ quy trình làm việc của nhóm phát triển. **Quy tắc bất di bất dịch: KHÔNG BAO GIỜ code hoặc push trực tiếp lên nhánh `main`.**

---

## 1. Mô Hình Phân Nhánh (Branching Strategy)

Nhóm áp dụng **GitHub Flow tinh gọn**:
* `main`: Nhánh duy nhất triển khai Production. Luôn trong trạng thái chạy ổn định 100%. Được bảo vệ và tự động deploy lên Vercel.
* Các nhánh tính năng/sửa lỗi được tạo từ `main` và gộp lại vào `main` thông qua **Pull Request (PR)**.

### Quy tắc đặt tên nhánh:
| Loại công việc | Tiền tố | Ví dụ |
| :--- | :--- | :--- |
| Tính năng mới | `feat/` | `feat/dark-mode`, `feat/export-pdf-prompt` |
| Sửa lỗi | `fix/` | `fix/copy-toast-ios`, `fix/excel-formula-escape` |
| Cải thiện UI/UX | `ui/` | `ui/mobile-drawer-animation` |
| Tối ưu hiệu năng | `perf/` | `perf/lazy-load-icons` |
| Cập nhật tài liệu | `docs/` | `docs/update-readme` |

---

## 2. Quy Trình 5 Bước Làm Việc Của Lập Trình Viên

### Bước 1: Luôn cập nhật code mới nhất từ `main`
Trước khi bắt tay làm việc, hãy đảm bảo nhánh `main` ở máy bạn là mới nhất:
```bash
git checkout main
git pull origin main
```

### Bước 2: Tạo nhánh riêng để làm việc
```bash
git checkout -b feat/ten-tinh-nang-moi
```

### Bước 3: Lập trình và kiểm tra kỹ thuật tại máy cá nhân
Trước khi commit, hãy tự chạy 3 lệnh kiểm tra:
```bash
npm run typecheck  # Kiểm tra lỗi TypeScript
npm run lint       # Kiểm tra chuẩn cú pháp ESLint
npm run build      # Đảm bảo bản build không bị gãy
```

### Bước 4: Viết Commit chuẩn mực (Conventional Commits)
Cú pháp: `<loại>(phạm vi): <mô tả ngắn>`
* Ví dụ tốt:
  * `feat(prompt-builder): thêm nút chia sẻ qua Zalo`
  * `fix(navbar): sửa lỗi tràn chữ trên màn hình hẹp`
  * `docs(readme): bổ sung hướng dẫn chạy dev`
* Tránh viết chung chung như: `update code`, `fix bug`, `asdf`.

```bash
git add .
git commit -m "feat(filter): thêm bộ lọc tìm kiếm theo tag"
git push origin feat/ten-tinh-nang-moi
```

### Bước 5: Mở Pull Request (PR) trên GitHub
1. Vào GitHub repo: `https://github.com/khanhnguyen0508/office-ai-hub`.
2. Bạn sẽ thấy thanh thông báo vàng xuất hiện: **"Compare & pull request"** ➔ Bấm vào đó.
3. Điền vào form mẫu PR (Checklist kiểm tra đã được nạp sẵn).
4. Hệ thống **GitHub Actions CI** sẽ tự động chạy kiểm tra TypeCheck, Lint và Build:
   - Nếu có dấu **tích xanh (Passed)**: Đủ điều kiện để bấm **Merge pull request** vào `main`.
   - Nếu có dấu **X đỏ (Failed)**: Bấm vào xem log lỗi, sửa lại ở nhánh cá nhân rồi `git push` lại, CI sẽ tự động kiểm tra lại.
5. Vercel sẽ tự động tạo một đường link **Preview Deployment** riêng cho nhánh đó để cả nhóm vào click thử nghiệm trước khi hợp nhất vào web chính!

---

## 3. Khóa Bảo Vệ Nhánh `main` Trên GitHub Settings

Để ngăn chặn tuyệt đối việc ai đó vô tình chạy `git push origin main`, Chủ dự án (Admin) hãy bật quy tắc bảo vệ:
1. Vào **Settings** của Repo trên GitHub ➔ Chọn mục **Branches** (cột bên trái).
2. Tại mục *Branch protection rules*, bấm **Add branch protection rule** (hoặc *Add rule*).
3. Điền **Branch name pattern**: `main`.
4. Tích chọn các ô sau:
   - ✅ **Require a pull request before merging** (Bắt buộc phải qua PR, cấm push trực tiếp).
   - ✅ **Require status checks to pass before merging** (Bắt buộc CI phải xanh mới cho merge):
     - Gõ tìm kiếm và chọn: `Typecheck, Lint & Build Verification`.
   - ✅ **Do not allow bypassing the above settings** (Áp dụng quy tắc cho tất cả mọi người, kể cả chủ repo).
5. Bấm **Save changes** ở cuối trang.
