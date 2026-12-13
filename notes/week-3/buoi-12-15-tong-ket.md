# Buổi 12–15 — Tổng kết scaffold

Liên kết: C:\\Users\\admin\\dev\\shopai-backend\\README.md và C:\\Users\\admin\\dev\\ShopAI\\README.md.

- Buổi 12: NestJS chạy trong WSL; GET / trả Hello World như slide.
- Buổi 13: Atlas thật đã nối xong qua tab browse trong opencode — cluster Cluster0 gói FREE (MongoDB 8.0.40, AWS 1 region), database shopai, IP hiện tại đã vào Network Access, DB user Atlas tự tạo (quyền Atlas Admin; bài nghiệp vụ sau nên tạo user readWrite riêng cho shopai). Đã kiểm chứng: npm run check:db ping OK; server DATABASE_ENABLED=true khởi động và /health/ready trả {status: ready, database: connected} HTTP 200. URI/mật khẩu chỉ trong .env local của backend, không commit, không đưa vào mobile.
- Buổi 14: schema Users/Products, config và health; chưa CRUD/auth/index dữ liệu.
- Buổi 15: màn hình setup kiểm tra health; bundle không đồng nghĩa chạy Android.
- Git: hai project mới chưa tạo remote/push.
