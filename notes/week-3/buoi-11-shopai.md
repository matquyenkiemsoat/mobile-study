# Buổi 11 — Kiến trúc ShopAI

Nguồn: PHAN_1/CHUONG-3-2.pdf, toàn bộ Chương 3, đặc biệt trang 6–34.

## Phạm vi Buổi 11–15

Dựng nền tảng, chưa xây ứng dụng thương mại điện tử hoàn chỉnh. Hai project mới:

- Backend: C:\Users\admin\dev\shopai-backend, chạy Node/npm trong WSL Ubuntu.
- Mobile: C:\Users\admin\dev\ShopAI, React Native Community CLI 21.1.2, TypeScript.
- Giữ nguyên bài Buổi 1–10 tại /home/viettuong/mobile-study.

## Ba tầng

1. React Native hiển thị giao diện, giữ state giao diện và gọi REST API.
2. NestJS kiểm tra đầu vào, áp dụng xác thực/quyền khi triển khai, xử lý yêu cầu và truy cập dữ liệu.
3. MongoDB Atlas lưu users/products/orders; Mongoose định nghĩa schema. Mobile không kết nối MongoDB trực tiếp.

Một lần mua hàng: mobile gửi mã sản phẩm và số lượng; backend kiểm tra giá/tồn kho từ DB, tính tiền rồi ghi đơn. Không tin tổng tiền do mobile gửi.

## Schema tối thiểu

### Users

- _id: ObjectId.
- email: string, chuẩn hóa và unique index cần tạo trên DB khi có API thật.
- passwordHash: string, chỉ lưu hash; không trả trong API và dùng select: false mặc định.
- name: string.
- role: buyer | seller | admin; mặc định buyer. Không cho người dùng tự gán admin.
- createdAt, updatedAt: Date.

### Products

- _id: ObjectId; sellerId: ObjectId tham chiếu Users. Ref không phải khóa ngoại tự động.
- name, description, category: string.
- price: số nguyên an toàn không âm theo đơn vị tiền nhỏ nhất; currency: VND | USD. VND dùng đồng, USD dùng cent. Không trộn với price USD thập phân của DummyJSON ở Buổi 10.
- stock: số nguyên an toàn không âm.
- images: string[] HTTPS; status: active | inactive | sold_out.
- createdAt, updatedAt: Date.

### Orders (thiết kế, chưa triển khai)

- buyerId, sellerId; mỗi đơn của một người bán.
- items chứa productId, quantity, unitPrice và currency tại lúc mua.
- total, currency; một đơn chỉ dùng một loại tiền.
- status: pending | confirmed | shipped | delivered | cancelled.
- shippingAddress và timestamps.

## Quyết định triển khai

- MongoDB Atlas là đích thật, chưa thay bằng dữ liệu giả khi mất kết nối.
- DATABASE_ENABLED=false chỉ chạy scaffold/health để học tiếp; không phải đã kết nối DB.
- API liveness có thể hoạt động khi chưa có URI; readiness trả 503 khi DB chưa sẵn sàng hoặc bị tắt.
- Chỉ cho IP cần thiết trong Atlas Network Access; không mở mặc định 0.0.0.0/0.
- Mật khẩu DB, JWT secret và API key AI chỉ ở backend, không đưa vào React Native bundle dù nằm trong .env.
- Auth/JWT, CRUD, orders, chat và AI là phần nghiệp vụ tiếp theo, không phải đã xong chỉ vì thư viện/module đã có.
- Mobile dùng một nút kiểm tra health, không gọi users giả và không hiển thị thành công khi chỉ Metro chạy.
- Không cài Android SDK/emulator trong đợt này vì ổ C còn khoảng 12 GB. Dung lượng trống bên trong WSL không chứng minh ổ Windows đủ chỗ cho VHDX tăng.
- Metro hoặc JS bundle không đồng nghĩa app Android đã chạy.

## Khác với một số lệnh trong slide

- Không cài react-native-cli global. Dùng @react-native-community/cli được chốt theo template.
- Không đưa OPENAI_API_KEY/GEMINI_API_KEY vào .env của mobile.
- API_BASE_URL trong mobile cần cấu hình bundler; .env không tự được React Native đọc.
- Backend ở WSL, emulator ở Windows: ưu tiên adb reverse hoặc kiểm chứng Windows localhost forwarding, không mặc định coi 10.0.2.2 luôn chạm được WSL.
- NODE_ENV cần được validate khi config đã nạp; ví dụ NODE_ENV chỉ là kiểm tra hình thức vì giá trị production chưa dùng.

## Tự kiểm tra sau buổi

- Vì sao mobile không giữ mật khẩu Atlas?
- Vì sao backend phải tự tính tổng tiền?
- Phân biệt health liveness, readiness và app thực sự chạy trên thiết bị.
- So sánh schema MongoDB với interface TypeScript: interface không kiểm tra dữ liệu runtime.
