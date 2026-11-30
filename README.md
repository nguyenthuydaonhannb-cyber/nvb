# HH3D Account Switcher

Userscript Tampermonkey hỗ trợ lưu và chuyển đổi nhiều tài khoản trên `hoathinh3d.id` và `hoathinh3d.pw`.

## Cài đặt
1. Cài tiện ích Tampermonkey trên Chrome.
2. Mở file [HH3D_Account_Switcher.user.js](./HH3D_Account_Switcher.user.js).
3. Nhấn **Raw** rồi chọn cài đặt userscript trong Tampermonkey.
4. Mở hoặc tải lại trang HH3D. Nhấn biểu tượng ⇄ để mở bảng điều khiển.

## Sử dụng
- Chọn **Thêm tài khoản**, nhập tên đăng nhập và mật khẩu rồi lưu.
- Nhấn **Chọn** để đăng nhập tài khoản đã lưu.
- Nhấn **Chuyển tài khoản tiếp theo** để đăng xuất tài khoản hiện tại và đăng nhập tài khoản kế tiếp.
- Có thể sửa hoặc xoá tài khoản trong bảng điều khiển.

## Lưu ý bảo mật
- Tài khoản và mật khẩu được lưu trong bộ nhớ Tampermonkey trên trình duyệt hiện tại; không gửi lên repository này hay máy chủ bên ngoài.
- Dữ liệu Tampermonkey không được đảm bảo mã hoá. Không dùng trên máy tính dùng chung; bảo vệ tài khoản Windows và trình duyệt.
- Repository này là Public. Không commit thông tin đăng nhập, cookie, token hoặc dữ liệu phiên.
- Nên thử với 1–2 tài khoản trước. Nếu đăng nhập không xác nhận được, script sẽ báo lỗi và dừng thay vì tự chuyển tiếp.

## Tương thích
- Chrome + Tampermonkey
- `https://hoathinh3d.id/*`
- `https://hoathinh3d.pw/*`
