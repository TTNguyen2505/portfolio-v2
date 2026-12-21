# Portfolio Việt – Anh

Dự án dùng Next.js App Router, TypeScript, React Compiler, Tailwind CSS v4 và `next-intl`. Trang chủ `/` chuyển tới [bản tiếng Việt](http://localhost:3000/vi). [Bản tiếng Anh](http://localhost:3000/en) dùng chung bố cục.

Đường dẫn `/about` chuyển tới [trang giới thiệu tiếng Anh](http://localhost:3000/en/about). Menu và chân trang dẫn đến bản cùng ngôn ngữ, gồm [tiếng Việt](http://localhost:3000/vi/about) và [tiếng Anh](http://localhost:3000/en/about).

## Chạy trên máy

Môi trường đã kiểm tra dùng Node.js 26 và pnpm 12.29.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Sửa giao diện tại `src/app/[locale]/page.tsx` và nội dung tại `src/i18n/messages/vi.json`, `src/i18n/messages/en.json`. Hàm `cn` trong `@/lib/utils` ghép các class có điều kiện và xử lý các class Tailwind xung đột.

Trong VS Code, cài hai tiện ích ESLint và Prettier được đề xuất để tự sửa lỗi và định dạng khi lưu.

## Các lệnh thường dùng

| Lệnh                                 | Công dụng                                                 |
| ------------------------------------ | --------------------------------------------------------- |
| `pnpm lint` / `pnpm lint:fix`        | Kiểm tra hoặc tự sửa lỗi ESLint                           |
| `pnpm format:check` / `pnpm format`  | Kiểm tra hoặc áp dụng định dạng Prettier                  |
| `pnpm typecheck`                     | Sinh kiểu cho các tuyến đường và chạy TypeScript          |
| `pnpm build` / `pnpm start`          | Tạo bản production và chạy bản đã tạo                     |
| `pnpm test:e2e` / `pnpm test:e2e:ui` | Chạy Playwright trong terminal hoặc mở giao diện kiểm thử |

`pnpm typecheck` dùng `tsc` của TypeScript 7 qua bí danh `typescript7`. Gói `typescript` cung cấp API TypeScript 6 cho `eslint-config-next`.

## Kiểm thử trình duyệt

Cài Chromium một lần trên máy mới, sau đó chạy bộ kiểm thử.

```sh
pnpm exec playwright install chromium
pnpm test:e2e
```

Playwright tự khởi động máy chủ ở cổng 3000 hoặc dùng lại máy chủ đang chạy khi kiểm thử cục bộ. Các bài kiểm thử trong `tests/e2e` kiểm tra chuyển ngôn ngữ, thuộc tính `lang`, mã 404 và các quy tắc WCAG A/AA mà axe có thể kiểm tra tự động trên Chromium desktop và Pixel 7 giả lập.

Chạy `pnpm exec playwright show-report` để xem báo cáo.
