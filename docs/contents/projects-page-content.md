# Projects Page Content

All visible copy, project entries, button labels, and image alt texts for the **Projects** page, ordered strictly from top to bottom as rendered on screen with English as the primary language and Vietnamese as the secondary language. Shared navigation and footer elements follow the Home Page Content and Footer & Contact Content.

> **Presentation note** · [60-30-10 light palette](../../DESIGN.md#color)
>
> Place the preview on a neutral panel. Mark the selected project with a lime badge and charcoal check. Keep the violet keyboard outline separate so moving focus leaves the selection clear.

---

## 1. Page Header

- **Eyebrow**
    - **EN:** `Projects`
    - **VI:** `Dự án`
- **Display Headline**
    - **EN:** `From Low-Level Systems to Modern Applications`
    - **VI:** `Từ hệ thống tầng thấp đến ứng dụng hiện đại`
- **Intro Paragraph**
    - **EN:** A collection of academic and personal software projects demonstrating how computer science fundamentals translate into structured, maintainable systems.
    - **VI:** Tổng hợp các dự án học thuật và cá nhân, minh họa quá trình chuyển hóa nền tảng khoa học máy tính thành những hệ thống phần mềm có cấu trúc rõ ràng và dễ bảo trì.

---

## 2. Shared Project Labels

- **Architecture Section Label**
    - **EN:** `Architecture Highlights`
    - **VI:** `Điểm nhấn kiến trúc`
- **Role Section Label**
    - **EN:** `My Role`
    - **VI:** `Vai trò của tôi`
- **Action Button Labels**
    - **Source Code — EN:** `View source code →`
    - **Source Code — VI:** `Xem mã nguồn →`
    - **Desktop Release — EN:** `Download release ↗`
    - **Desktop Release — VI:** `Tải bản phát hành ↗`
    - **Live Website — EN:** `Visit live site ↗`
    - **Live Website — VI:** `Truy cập trang web ↗`

---

## 3. Project 1 — BMP24 Processor

- **Title:** `BMP24 Processor`
- **Classification**
    - **EN:** `Command-Line 24-Bit Image Processing Tool · Academic Team Project`
    - **VI:** `Công cụ xử lý ảnh BMP 24-bit dòng lệnh · Đồ án nhóm môn Cấu trúc dữ liệu & Giải thuật`
- **Highlight Tags:** `C++17` · `CMake` · `Ninja` · `Linear Algebra` · `CLI`
- **Summary Paragraph**
    - **EN:** A zero-dependency command-line utility built from scratch to parse raw 24-bit BMP binary headers, apply pixel-level color filters, and execute matrix-based geometric transformations.
    - **VI:** Công cụ dòng lệnh viết thuần bằng C++17 từ đầu để đọc cấu trúc nhị phân ảnh BMP 24-bit, áp dụng bộ lọc màu từng điểm ảnh và thực hiện các phép biến đổi hình học bằng ma trận.
- **Architecture Highlights**
    - **Point 1 — EN:** Separates public header interfaces from implementation files across independent math, geometry, and image I/O modules.
    - **Point 1 — VI:** Tách biệt rõ ràng giao diện file tiêu đề khỏi mã nguồn cài đặt theo từng module độc lập về toán học, hình học và đọc ghi tệp ảnh.
    - **Point 2 — EN:** Performs binary memory mapping and bilinear pixel interpolation directly without external graphics libraries.
    - **Point 2 — VI:** Thao tác trực tiếp trên vùng nhớ nhị phân và nội suy song tuyến tính từng điểm ảnh mà không phụ thuộc thư viện đồ họa ngoài.
- **My Role**
    - **Technical — EN:** Implemented the core geometric transformation, matrix operation, and pixel interpolation modules from scratch.
    - **Technical — VI:** Trực tiếp cài đặt từ đầu các module biến đổi hình học, tính toán ma trận và nội suy điểm ảnh.
    - **Organization — EN:** Initiated the project scope, divided tasks across a five-member team, and standardized the modular build setup.
    - **Organization — VI:** Khởi xướng ý tưởng đề tài, phân chia công việc cho nhóm năm thành viên và chuẩn hóa cấu trúc biên dịch theo module.
- **Available Actions:** `View source code →` · `Download release ↗`
- **Preview Image Alt Text**
    - **EN:** `Before and after comparison of BMP24 Processor geometric transformations alongside command-line output`
    - **VI:** `So sánh kết quả biến đổi hình học của BMP24 Processor kèm giao diện dòng lệnh`

---

## 4. Project 2 — WordSprint

- **Title:** `WordSprint`
- **Classification**
    - **EN:** `Offline Windows Vocabulary Puzzle Game · Academic Team Project`
    - **VI:** `Ứng dụng luyện từ vựng tiếng Anh trên Windows · Đồ án nhóm môn Lập trình hướng đối tượng`
- **Highlight Tags:** `C++20` · `Qt 6` · `React 19` · `TypeScript` · `SQLite`
- **Summary Paragraph**
    - **EN:** An offline desktop vocabulary game pairing a native C++ backend with a modern web interface to turn CEFR word practice into timed puzzle challenges.
    - **VI:** Ứng dụng luyện từ vựng tiếng Anh ngoại tuyến trên Windows, kết hợp lõi xử lý C++ thuần với giao diện web hiện đại để biến việc ôn tập từ vựng chuẩn CEFR thành thử thách giải đố tính giờ.
- **Architecture Highlights**
    - **Point 1 — EN:** Bridges a native desktop shell and local relational database with an interactive web interface through bidirectional IPC channels.
    - **Point 1 — VI:** Kết nối lõi ứng dụng desktop và cơ sở dữ liệu cục bộ với tầng giao diện tương tác thông qua kênh giao tiếp hai chiều.
    - **Point 2 — EN:** Decouples game state, timed scoring rules, and dictionary queries from visual presentation components.
    - **Point 2 — VI:** Tách bạch logic trạng thái trò chơi, quy tắc tính điểm và truy vấn từ điển khỏi các thành phần hiển thị giao diện.
- **My Role**
    - **Technical — EN:** Selected the hybrid desktop-web architecture, designed the end-to-end interface, and built reusable frontend components wired to the native backend.
    - **Technical — VI:** Lựa chọn kiến trúc lai desktop-web, thiết kế toàn bộ giao diện người dùng và phát triển các thành phần hiển thị kết nối với lõi xử lý phía dưới.
    - **Organization — EN:** Established repository conventions, branching workflows, and integration guidelines for the development team.
    - **Organization — VI:** Thiết lập quy ước tổ chức mã nguồn, luồng làm việc nhóm và quy chuẩn tích hợp cho các thành viên.
- **Available Actions:** `View source code →` · `Download release ↗`
- **Preview Image Alt Text**
    - **EN:** `WordSprint gameplay screen showing vocabulary puzzle cards and stage timer`
    - **VI:** `Màn hình chơi WordSprint hiển thị thẻ giải đố từ vựng và đồng hồ đếm ngược`

---

## 5. Project 3 — Portfolio

- **Title:** `Portfolio`
- **Classification**
    - **EN:** `Bilingual Developer Portfolio Template · Personal Project`
    - **VI:** `Mẫu Portfolio lập trình viên song ngữ · Dự án cá nhân`
- **Highlight Tags:** `Next.js` · `TypeScript` · `Tailwind CSS`
- **Summary Paragraph**
    - **EN:** An English-first bilingual portfolio engineered with strict separation between structured domain content, localized interface dictionaries, and semantic design tokens.
    - **VI:** Website portfolio song ngữ ưu tiên tiếng Anh được tổ chức tách bạch giữa dữ liệu nội dung, từ điển giao diện đa ngôn ngữ và hệ thống biến thiết kế.
- **Architecture Highlights**
    - **Point 1 — EN:** Layers profile, project, and roadmap content models separately from localized UI strings for effortless content updates.
    - **Point 1 — VI:** Phân tách dữ liệu hồ sơ, dự án và lộ trình khỏi chuỗi văn bản giao diện để thuận tiện cập nhật và mở rộng.
    - **Point 2 — EN:** Implements a multi-tier semantic token system to keep typography, spacing, and surface colors consistent across breakpoints.
    - **Point 2 — VI:** Áp dụng hệ thống biến thiết kế phân tầng giúp đồng bộ kiểu chữ, khoảng cách và màu sắc trên mọi kích thước màn hình.
- **My Role**
    - **Technical — EN:** Architected the bilingual routing, modular content layer, and semantic design token system.
    - **Technical — VI:** Thiết kế cấu trúc định tuyến đa ngôn ngữ, tầng dữ liệu tách lớp và hệ thống biến giao diện.
    - **Organization — EN:** Authored concise content specifications so the template can be reused cleanly across personal and team profiles.
    - **Organization — VI:** Xây dựng bộ tài liệu đặc tả nội dung gọn gàng để mẫu giao diện có thể tái sử dụng thuận tiện cho cá nhân và nhóm.
- **Available Actions:** `View source code →` · `Visit live site ↗`
- **Preview Image Alt Text**
    - **EN:** `Portfolio homepage showcasing technical foundations and featured projects`
    - **VI:** `Giao diện trang chủ Portfolio hiển thị nền tảng kỹ thuật và các dự án nổi bật`

---

## 6. Call to Action

- **Eyebrow**
    - **EN:** `Next Step`
    - **VI:** `Bước tiếp theo`
- **Section Heading**
    - **EN:** `Interested in How I Work?`
    - **VI:** `Quan tâm đến quy trình làm việc của tôi?`
- **Prompt Paragraph**
    - **EN:** Explore my team collaboration principles and engineering roadmap, or reach out directly to discuss internships and research opportunities.
    - **VI:** Tìm hiểu thêm về nguyên tắc phối hợp nhóm và lộ trình phát triển của tôi, hoặc liên hệ trực tiếp để trao đổi về cơ hội thực tập và nghiên cứu.
- **Primary Action Button**
    - **EN:** `Explore my workflow →`
    - **VI:** `Xem quy trình & lộ trình →`
- **Secondary Action Link**
    - **EN:** `Contact me ↓`
    - **VI:** `Liên hệ với tôi ↓`
