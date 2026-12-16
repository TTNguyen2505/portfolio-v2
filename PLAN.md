# Kế hoạch triển khai Portfolio v1.0

Portfolio giới thiệu **Trần Trọng Nguyên (Nathan Tran)** đến các nhóm tuyển dụng Software Engineer Intern/Fresher và đối tác nghiên cứu. Sau khi xem trang chủ, người đọc có thể kiểm tra kết quả dự án, hiểu phần việc của Nguyên rồi liên hệ hoặc xem CV.

**Trạng thái hiện tại** — Home song ngữ và trang 404 đã dùng hệ thiết kế sáng của giai đoạn 2. Giai đoạn 1 vẫn còn các việc về dữ liệu, định tuyến và nội dung của Projects và About.

## 1. Phạm vi và nguồn nội dung

Ba trang chính dùng chung điều hướng và phần liên hệ cuối trang. Mỗi tài liệu dưới đây quy định thứ tự hiển thị, nội dung EN/VI, nhãn hành động và văn bản thay thế cho ảnh.

| Đặc tả                                                        | Trải nghiệm cần hoàn thành                                    | Điểm đến                       |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------ |
| [Home](./docs/contents/home-page-content.md)                  | Giới thiệu cá nhân, ba nền tảng kỹ thuật, hai dự án nổi bật   | `/en`, `/vi`                   |
| [Projects](./docs/contents/projects-page-content.md)          | Xem kết quả, kiến trúc và đóng góp cá nhân trong ba dự án     | `/en/projects`, `/vi/projects` |
| [About](./docs/contents/about-page-content.md)                | Tìm hiểu cách làm việc nhóm, lộ trình và sở thích cá nhân     | `/en/about`, `/vi/about`       |
| [Footer & Contact](./docs/contents/footer-contact-content.md) | Liên hệ trực tiếp, mở hồ sơ, điều hướng và quay lại đầu trang | `#contact` trên trang hiện tại |

[DESIGN.md](./DESIGN.md) quy định cách trình bày và tương tác. Kế hoạch này xác định kết quả cần đạt và cách kiểm tra. Chọn cách tổ chức mã nguồn khi triển khai từng tính năng, ưu tiên tận dụng những gì dự án đã có.

## 2. Hiện trạng đã đối chiếu

### Giai đoạn 0 — Nền tảng đã có

- [x] Thiết lập Next.js 16.5.2, React 19, TypeScript strict, Tailwind CSS v4 và pnpm 12.29.0. [Cấu hình Next.js](./next.config.ts) đã bật React Compiler, Cache Components, Partial Prefetching và plugin `next-intl`.
- [x] Chuẩn hóa LF, ESLint, Prettier, thiết lập lưu tệp trong VS Code và [hàm `cn`](./src/lib/utils.ts) theo [hướng dẫn khởi tạo](./docs/init-nextjs-project.md).
- [x] Dùng App Router với `[locale]`. [Layout](./src/app/[locale]/layout.tsx) khai báo hai locale qua `generateStaticParams` và đặt `html lang`. [Cấu hình yêu cầu](./src/i18n/request.ts) đọc locale từ `next/root-params` và trả 404 nếu giá trị nằm ngoài [danh sách hỗ trợ](./src/i18n/config.ts).
- [x] [Home mẫu](./src/app/[locale]/page.tsx) có liên kết chuyển ngôn ngữ và lấy lời chào, mô tả cùng nhãn điều hướng từ hai từ điển [EN](./src/i18n/messages/en.json) và [VI](./src/i18n/messages/vi.json).
- [x] [Playwright](./playwright.config.ts) tự chạy máy chủ phát triển. [Bộ kiểm thử Home](./tests/e2e/home.spec.ts) có bốn kịch bản chạy trên Desktop Chrome và Pixel 7 giả lập, gồm kiểm tra `lang` và axe cho từng locale, chuyển ngôn ngữ và lỗi 404.

### Từ hiện trạng đến v1.0

| Hạng mục          | Hiện tại                                                                                                | Mục tiêu v1.0                                                                             |
| ----------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Ngôn ngữ mặc định | `/` chuyển đến `/vi`. README và kiểm thử đang theo hành vi này.                                         | Ưu tiên tiếng Anh theo đặc tả. Đổi đồng bộ chuyển hướng, tài liệu và kiểm thử sang `/en`. |
| Nội dung          | Hai từ điển có lời chào, giới thiệu ngắn, nhãn cho Home và thông báo 404.                               | Đủ nội dung, nhãn, mô tả ảnh và metadata cho cả hai ngôn ngữ.                             |
| Điều hướng        | Bộ chuyển ngôn ngữ luôn dẫn về Home.                                                                    | Giữ trang, tham số truy vấn, mục đang xem và dự án đang chọn.                             |
| Giao diện         | [Token](./src/styles/tokens.css) và [Tailwind](./src/app/globals.css) dùng chung cho Home và trang 404. | Một hệ màu sáng, kiểu chữ và khoảng cách theo thiết kế.                                   |
| Tài nguyên        | Home dùng minh họa SVG trong lúc chờ ảnh chính thức.                                                    | Ảnh thật, CV và các liên kết đã xác minh.                                                 |

## 3. Lộ trình triển khai

### Giai đoạn 1 — Nội dung song ngữ và định tuyến

- [ ] Mở rộng hai từ điển hiện có với cùng bộ khóa cho điều hướng, nút, trạng thái, nhãn trợ năng và metadata. Dùng chung giao diện cho EN và VI.
- [ ] Quản lý hồ sơ, dự án và lộ trình bằng dữ liệu TypeScript dùng chung. Mỗi dự án có một ID ổn định, một bộ liên kết và hai phiên bản nội dung EN/VI. Home dùng bản tóm tắt, Projects dùng phần phân tích chi tiết.
- [ ] Tạo Projects và About cho hai locale. Chuyển `/`, `/projects` và `/about` tới bản tiếng Anh tương ứng. Cập nhật [README](./README.md) và kiểm thử chuyển hướng trong cùng thay đổi.
- [ ] Giữ tham số truy vấn và phần sau dấu `#` khi đổi ngôn ngữ theo [hướng dẫn Next.js UI](./docs/nextjs-ui.md). Tiếp tục trả 404 cho locale không hợp lệ.

**Nghiệm thu** — Sáu URL của ba trang chính mở trực tiếp được. Đổi EN → VI → EN hoặc tải lại trang đều giữ đúng nội dung và ngữ cảnh.

### Giai đoạn 2 — Hệ thống thiết kế

- [x] Xây dựng [design token](./docs/design-tokens.md) theo các lớp Seed → Primitive → Semantic và [ánh xạ sang Tailwind v4](./docs/tailwind-v4.md). Bắt đầu từ các vai trò cần cho trang đầu tiên.
- [x] Dùng [bảng màu sáng 60-30-10](./DESIGN.md#color) trên mọi trang, kể cả khi hệ điều hành dùng chế độ tối. Tím dành cho hành động chính và viền focus. Xanh lime kèm dấu chọn màu than biểu thị lựa chọn. Hai màu nhấn dùng chung 10%.
- [x] Dùng Inter cho văn bản, JetBrains Mono cho thông tin kỹ thuật và Patrick Hand cho ghi chú viết tay ngắn. Chuyển thang chữ tại `48rem`. Kiểm tra chiều cao dòng tiêu đề tiếng Việt khi đứng yên và khi chuyển động.
- [x] Chỉ giới hạn **vùng chữ** ở chiều rộng tối đa 1440px. Căn giữa vùng chữ với lề ngang tối thiểu 16/24/48px tùy màn hình theo [quy tắc bố cục](./DESIGN.md#spatial-guardrails-shape-and-depth).
- [x] Bố trí ảnh độc lập với vùng chữ. Ảnh chân dung có thể mở rộng về một phía, bộ ảnh và ảnh dự án có thể trải hết chiều ngang màn hình. Giữ đúng tỷ lệ và phần quan trọng của ảnh khi thu nhỏ.

**Nghiệm thu** — Tiêu đề tiếng Việt không bị cắt dấu. Người dùng phân biệt được mục đang chọn và vị trí focus ngay cả khi xem ở thang xám.

**Phạm vi đã kiểm tra** — [Playwright](./tests/e2e/design-system.spec.ts) kiểm tra hai ngôn ngữ từ 320 đến 1920px, gồm hai phía của mốc đổi cỡ chữ và lề. Ở 1920px, vùng chữ rộng 1440px và ảnh thử 16:9 rộng 1920px. Khi có ảnh chân dung và ảnh dự án chính thức, kiểm tra lại chủ thể và chi tiết theo [hướng dẫn đánh giá giao diện](./docs/ui-review.md).

### Giai đoạn 3 — Điều hướng và liên hệ cuối trang

- [ ] Hiển thị tên theo locale, các mục Home, Projects, About, Contact và bộ chuyển EN/VI. Tên dẫn về Home cùng ngôn ngữ. Contact dẫn đến `#contact` ngay trên trang.
- [ ] Đánh dấu trang và ngôn ngữ hiện tại. Menu di động có nhãn mở và đóng bằng cả hai ngôn ngữ, hỗ trợ Escape và trả focus về nút mở sau khi đóng.
- [ ] Mở đầu vùng liên hệ bằng lời mời trao đổi về cơ hội thực tập, vị trí Fresher và hợp tác nghiên cứu, kèm liên kết về `#top`.
- [ ] Hiển thị các thao tác Email, Telegram, xem CV. Tiếp theo là thông tin cá nhân, nhóm liên kết Home/Projects/About và nhóm hồ sơ GitHub/Telegram/Email/CV.
- [ ] Kết thúc bằng dòng chữ `nathan tran`, bản quyền 2026 theo tên từng ngôn ngữ và giờ địa phương UTC+7.

**Nghiệm thu** — Từ mỗi trang, người dùng có thể tới phần liên hệ, mở kênh liên lạc và về đầu trang bằng bàn phím hoặc cảm ứng. Đổi ngôn ngữ tại `#contact` vẫn giữ vị trí liên hệ.

### Giai đoạn 4 — Home

Triển khai theo [đặc tả Home](./docs/contents/home-page-content.md) từ trên xuống.

- [ ] **Hero** giới thiệu tên, định hướng Intern/Fresher, TP.HCM và ngành Công nghệ thông tin tại UTC2. Liên kết chính “Cuộn xuống để xem tiếp ↓” (EN “Scroll down to see more ↓”) dẫn đến phần kế tiếp `#foundations`. Giữ nút phụ “Xem CV” và liên kết nhanh Email/GitHub.
- [ ] Bổ sung nhãn UTC2, trích dẫn Kent Beck và ba ảnh chân dung, góc làm việc, khuôn viên trường với mô tả EN/VI.
- [ ] **Nền tảng kỹ thuật** trình bày hệ thống tầng thấp và giải thuật, kiến trúc module và OOP, ứng dụng web và desktop. Liên kết tới quy trình làm việc và lộ trình trên About.
- [ ] **Dự án nổi bật** hiển thị BMP24 Processor trước WordSprint. Mỗi thẻ có công nghệ, tóm tắt và liên kết tới đúng mục kiến trúc và vai trò trên Projects. Cuối phần có liên kết xem tất cả dự án.

**Nghiệm thu** — Thay lời chào mẫu và cập nhật kiểm thử tiêu đề Home. Cả hai thẻ mở đúng dự án theo ngôn ngữ hiện tại.

### Giai đoạn 5 — Projects

Mở đầu bằng tiêu đề và đoạn giới thiệu theo [đặc tả Projects](./docs/contents/projects-page-content.md). Mỗi dự án có phân loại, công nghệ, tóm tắt, ảnh kết quả, hai điểm kiến trúc và đóng góp cá nhân về kỹ thuật lẫn tổ chức.

| Thứ tự và ID ổn định                   | Trọng tâm                                                         | Hành động khi có URL hợp lệ     |
| -------------------------------------- | ----------------------------------------------------------------- | ------------------------------- |
| 1. BMP24 Processor · `bmp24-processor` | Xử lý ảnh BMP 24-bit, biến đổi ma trận và nội suy bằng C++17      | Xem mã nguồn, tải bản phát hành |
| 2. WordSprint · `wordsprint`           | Ứng dụng học từ vựng ngoại tuyến với C++20, Qt 6, React và SQLite | Xem mã nguồn, tải bản phát hành |
| 3. Portfolio · `personal-portfolio`    | Dữ liệu có cấu trúc, từ điển song ngữ và hệ thống token           | Xem mã nguồn, truy cập website  |

- [ ] Trên màn hình rộng, đặt vùng xem trước cố định cạnh danh sách. Khi chọn dự án, cập nhật ảnh, thông tin và URL. Di chuyển focus bằng Tab vẫn giữ dấu chọn hiện tại.
- [ ] Trên màn hình hẹp, xếp thông tin và ảnh trong từng mục theo thứ tự đọc. Tên và mô tả dự án có trong HTML ban đầu.
- [ ] Hỗ trợ mở từ Home, liên kết trực tiếp, tải lại, Back/Forward và đổi locale. Kiểm tra cả ba ID với liên kết có tham số truy vấn.
- [ ] Kết trang bằng CTA chính tới quy trình làm việc trên About và liên kết phụ tới `#contact`.

**Nghiệm thu** — Mở `/en/projects#wordsprint`, đổi sang `/vi/projects#wordsprint`, rồi tải lại vẫn thấy đúng dự án. Hành vi tương tự áp dụng cho hai ID còn lại.

### Giai đoạn 6 — About

Giữ thứ tự năm phần trong [đặc tả About](./docs/contents/about-page-content.md).

- [ ] **Câu chuyện nghề nghiệp** giới thiệu động lực theo đuổi kỹ thuật phần mềm, việc học tại UTC2 và ảnh tại góc làm việc.
- [ ] **Cách làm việc nhóm** trình bày ba nguyên tắc gồm thống nhất quy chuẩn từ đầu, tách module độc lập và góp ý mã nguồn kèm tài liệu. Bổ sung sơ đồ cộng tác.
- [ ] **Lộ trình nghề nghiệp** giải thích vai trò của phân tích, thiết kế và kiểm chứng khi dùng AI. Nêu rõ mục tiêu của từng giai đoạn trong bảng bên dưới.
- [ ] **Ngoài giờ viết mã** chia sẻ về ghi chép kiến thức, thiết kế tối giản và giải đố.
- [ ] **Cùng kết nối** dẫn tới `#contact` bằng CTA chính và tới Projects bằng liên kết phụ.

| Giai đoạn | Mục tiêu                                                                                                              |
| --------- | --------------------------------------------------------------------------------------------------------------------- |
| 2026–2027 | Củng cố nền tảng khoa học máy tính, hoàn thành chương trình học và tham gia đội ngũ kỹ thuật ở vị trí Intern/Fresher. |
| 2027–2028 | Phụ trách tính năng từ API, cơ sở dữ liệu đến giao diện và kiểm thử trong môi trường thực tế.                         |
| 2028–2029 | Phát triển năng lực kiến trúc hệ thống, tối ưu backend và tích hợp AI vào sản phẩm.                                   |

**Nghiệm thu** — Liên kết từ Home và Projects đưa người đọc đến phần làm việc nhóm. Ba mốc hiển thị đúng thứ tự, dễ đọc trên điện thoại và đầy đủ ở cả hai ngôn ngữ.

### Giai đoạn 7 — Kiểm thử và chuẩn bị phát hành

- [ ] Mở rộng Playwright và axe khi triển khai từng tính năng. Bổ sung kiểm thử đơn vị cho dữ liệu và liên kết. Dự án hiện chưa có lệnh chạy bộ kiểm thử đơn vị.
- [ ] Hoàn thiện title, description, canonical, hreflang, Open Graph, sitemap, robots và favicon. Chỉ khai báo phiên bản ngôn ngữ đã có nội dung tương ứng.
- [ ] Tối ưu ảnh, font và JavaScript. Ưu tiên Server Components cho nội dung, giới hạn Client Components ở nơi cần tương tác. Kiểm tra chế độ giảm chuyển động.
- [ ] Cập nhật hướng dẫn chạy, kiểm thử và triển khai. Xác minh bản production tại máy trước khi bàn giao, chưa triển khai công khai.

## 4. Kiểm thử và nghiệm thu

### Lệnh hiện có

Dùng các lệnh trong [package.json](./package.json). Chạy `pnpm exec playwright install chromium` một lần trên máy mới trước khi chạy E2E.

```sh
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test:e2e
pnpm build
pnpm start
```

Playwright tự khởi động máy chủ phát triển khi cần. Dùng `pnpm start` sau khi build để kiểm tra bản production. Khi chỉ sửa kế hoạch, chạy `pnpm exec prettier --check PLAN.md` và kiểm tra các liên kết tương đối.

### Ma trận kiểm tra

Áp dụng [hướng dẫn đánh giá giao diện](./docs/ui-review.md) cho cả EN và VI. Các kích thước dưới đây là phạm vi cần kiểm tra, bao gồm cả những thiết bị chưa có trong cấu hình Playwright.

| Hạng mục             | Tiêu chí                                                                                                                                            |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kích thước           | 320, 390, 768, 1024, 1280, 1440 và 1920px. Không tràn ngang, nhãn dài và dấu tiếng Việt hiển thị đầy đủ.                                            |
| Chữ và hình ảnh      | Ở màn hình 1920px, vùng chữ rộng tối đa 1440px. Ảnh có thể rộng hơn vùng chữ. Kiểm tra chủ thể và chi tiết quan trọng trên cả màn hình hẹp và rộng. |
| Điều hướng           | Thử liên kết trực tiếp, đổi ngôn ngữ hai chiều, tải lại, Back/Forward, `#foundations`, các ID dự án, `#contact` và `#top`.                          |
| Bàn phím và trợ năng | Kiểm tra Tab, Shift+Tab, Enter, Space, Escape, tên truy cập và thứ tự focus. Không có vi phạm trong các quy tắc WCAG A/AA được axe kiểm tra.        |
| Màu sắc              | Giao diện luôn sáng. Độ tương phản chữ đạt ít nhất 4.5:1, biểu tượng chức năng, viền thiết yếu và focus đạt 3:1.                                    |
| Chuyển động          | Khi bật giảm chuyển động, bỏ cuộn mượt và hiệu ứng dịch chuyển. Nội dung và điều khiển dùng được ngay.                                              |
| SEO và hiệu năng     | Kiểm tra metadata theo locale trên bản production. Mục tiêu Lighthouse là Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 90 và SEO ≥ 95.    |

### Tài nguyên cần bổ sung

- [ ] Ảnh chân dung, góc làm việc, khuôn viên UTC2, sơ đồ cộng tác và ảnh kết quả của ba dự án.
- [ ] CV PDF, URL GitHub và Telegram, kho mã nguồn, bản phát hành BMP24 Processor và WordSprint, URL Portfolio khi có bản công khai.
- [ ] Tên miền chính thức cho canonical, hreflang và sitemap. Kiểm tra email theo đặc tả liên hệ trước khi bàn giao.

Chỉ kích hoạt liên kết đã có đích hợp lệ. Trong lúc phát triển có thể dùng ảnh tạm. Thay bằng ảnh chính thức và đối chiếu mô tả ảnh trước khi nghiệm thu.

### Mốc bàn giao

| Mốc                        | Kết quả cần kiểm chứng                                                                                                                                         |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M1 · Nền tảng và thiết kế  | Sáu URL nội dung hoạt động, dùng chung hệ thống thiết kế sáng và dữ liệu song ngữ.                                                                             |
| M2 · Điều hướng và liên hệ | Đổi ngôn ngữ tại chỗ, dùng được menu di động và liên hệ từ mọi trang.                                                                                          |
| M3 · Nội dung              | Home, Projects và About đủ nội dung, đúng thứ tự, liên kết tới đúng mục.                                                                                       |
| M4 · Bản bàn giao          | Các lệnh kiểm tra và build đạt, không còn nội dung mẫu, ảnh tạm, liên kết hỏng hoặc lỗi console chưa xử lý. Có kết quả kiểm tra thủ công và tài liệu vận hành. |

Chia thay đổi theo từng kết quả có thể kiểm tra độc lập và thực hiện review theo [CONTRIBUTING.md](./CONTRIBUTING.md).
