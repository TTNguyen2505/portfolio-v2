# Quy trình khởi tạo và thiết lập dự án Portfolio (Next.js + TypeScript)

Tài liệu này tổng hợp trình tự các bước khởi tạo, chuẩn hóa môi trường phát triển và thiết lập kiểm thử tự động cho dự án **Portfolio song ngữ Việt – Anh** bằng `pnpm`.

---

## Bước 1: Khởi tạo dự án Next.js với các phiên bản mới nhất

Sử dụng `pnpm create next-app@latest` kèm cờ `--yes` (áp dụng cấu hình chuẩn mặc định gồm App Router, Tailwind CSS, ESLint, thư mục `src/`, Turbopack và alias `@/*`), cờ `--typescript` và `--use-pnpm`:

```bash
pnpm create next-app@latest portfolio --yes --typescript --use-pnpm
cd portfolio
```

Cập nhật lõi framework và cài đặt toàn bộ thư viện chính cùng công cụ phát triển ở phiên bản mới nhất (`@latest`):

```bash
pnpm add next@latest react@latest react-dom@latest clsx@latest lenis@latest lucide-react@latest motion@latest next-intl@latest ogl@latest tailwind-merge@latest

pnpm add -D @axe-core/playwright@latest @playwright/test@latest @tailwindcss/turbopack@latest babel-plugin-react-compiler@latest eslint@latest eslint-config-next@latest eslint-config-prettier@latest prettier@latest prettier-plugin-tailwindcss@latest tailwindcss@latest typescript@latest
```

---

## Bước 2: Chuẩn hóa cấu hình Git

- Thiết lập quy tắc chuẩn hóa ký tự xuống dòng (`LF`), bảo vệ các định dạng tệp nhị phân và thu gọn hiển thị diff cho tệp khóa thư viện.
- Bổ sung danh sách loại trừ các thư mục báo cáo và bộ nhớ đệm kiểm thử tự động khỏi kho lưu trữ.

---

## Bước 3: Cấu hình công cụ kiểm tra tĩnh, định dạng mã nguồn và trình biên dịch

- Thiết lập quy tắc kiểm tra cú pháp và chất lượng mã nguồn theo chuẩn Flat Config tương thích với Prettier.
- Cấu hình Prettier hỗ trợ tự động sắp xếp class Tailwind CSS v4:

```json
{
    "plugins": ["prettier-plugin-tailwindcss"],
    "tailwindStylesheet": "./src/app/globals.css",
    "printWidth": 120,
    "tabWidth": 4,
    "useTabs": false,
    "semi": false,
    "singleQuote": true,
    "jsxSingleQuote": false,
    "trailingComma": "none",
    "bracketSpacing": false,
    "bracketSameLine": true,
    "arrowParens": "always",
    "endOfLine": "lf",
    "overrides": [
        {
            "files": ["*.md", "*.mdx"],
            "options": {
                "proseWrap": "preserve"
            }
        }
    ]
}
```

- Khai báo danh sách thư mục và tệp bỏ qua khi định dạng tự động.
- Kích hoạt tính năng React Compiler trong cấu hình khung ứng dụng Next.js.
- Thiết lập tự động sửa lỗi lint và định dạng mã nguồn khi lưu trên trình soạn thảo.

---

## Bước 4: Thiết lập tập lệnh vận hành và tiện ích gộp class

- Khai báo các tập lệnh phát triển, đóng gói, kiểm tra lint, định dạng, kiểm tra kiểu dữ liệu tĩnh và chạy kiểm thử đầu cuối.
- Xây dựng hàm tiện ích gộp và xử lý xung đột class Tailwind CSS.

---

## Bước 5: Thiết lập hệ thống kiểm thử tự động và trợ năng

- Cài đặt nhân trình duyệt phục vụ kiểm thử đầu cuối.
- Cấu hình môi trường kiểm thử đa kích thước màn hình (Desktop và Mobile) có khả năng tự động khởi chạy máy chủ phát triển.
- Tạo kịch bản kiểm thử tự động về tiêu chuẩn trợ năng và thuộc tính ngôn ngữ cho các tuyến đường song ngữ.
