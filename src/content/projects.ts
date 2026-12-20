export type Locale = 'en' | 'vi'

export type LocalizedText = {
    en: string
    vi: string
}

export type ProjectThumbnailIcon = 'cli' | 'cards' | 'web'

export type ProjectSecondaryAction = {
    labelKey: 'downloadRelease' | 'visitLiveSite'
    /** Placeholder URL — replace with your real release download or live website URL. */
    url: string
}

export type ProjectItem = {
    /** Unique URL anchor & selection ID (used in /projects#<id>). Keep lowercase kebab-case. */
    id: string
    /** Zero-padded display index auto-derived if omitted. */
    orderLabel?: string
    /** Wireframe thumbnail motif rendered when `previewImage` is null. */
    thumbnailIcon: ProjectThumbnailIcon
    /** Short label displayed inside compact Tablet & Mobile thumbnail cards. */
    shortTitle: string
    /** Full project title. */
    title: string
    /** Full project classification shown on Desktop and Tablet detail modals. */
    classification: LocalizedText
    /** Optional shorter classification shown on Mobile detail modal. */
    classificationShort?: LocalizedText
    /** Type tag displayed on side preview cards in Featured Projects. */
    deckType: string
    /** Technology and domain highlight chips. */
    tags: string[]
    /** Concise project summary shown on Featured Projects card and detail modal. */
    summary: LocalizedText
    /** Bullet points for "Architecture Highlights". */
    architectureHighlights: LocalizedText[]
    /** Personal contribution details for "My Role". */
    role: {
        technical: LocalizedText
        organization: LocalizedText
    }
    /** Optional real screenshot path under `public/` (e.g. '/Image/bmp24-preview.png'). Keep null for wireframe placeholder. */
    previewImage: string | null
    /** Placeholder label shown inside wireframe preview frame when `previewImage` is null. */
    previewLabel: LocalizedText
    /** Compact placeholder label shown on Tablet/Mobile wireframe preview frame. */
    previewLabelShort?: LocalizedText
    /** Accessible alt text for the project preview image. */
    previewAlt: LocalizedText
    /** GitHub repository URL opened by "View source code" button (placeholder — replace with real repo URL). */
    githubUrl: string
    /** Secondary CTA button shown alongside "View source code" in the detail modal. */
    secondaryAction: ProjectSecondaryAction
}

/**
 * Dynamic project catalog.
 * - Add a new project: append a new `ProjectItem` object to this array.
 * - Edit a project: update any field (title, tags, summary, githubUrl, previewImage, etc.).
 * - Remove a project: delete its object from this array.
 * Featured Projects on Home, the Projects count badge, the thumbnail grid, and the detail modal
 * all render directly from this list without layout changes.
 */
export const projects: ProjectItem[] = [
    {
        id: 'bmp24-processor',
        thumbnailIcon: 'cli',
        shortTitle: 'BMP24',
        title: 'BMP24 Processor',
        classification: {
            en: 'Command-Line 24-Bit Image Processing Tool · Academic Team Project',
            vi: 'Công cụ xử lý ảnh BMP 24-bit dòng lệnh · Đồ án nhóm môn Cấu trúc dữ liệu & Giải thuật'
        },
        classificationShort: {
            en: '24-Bit BMP CLI · Academic Team Project',
            vi: 'Công cụ BMP 24-bit CLI · Đồ án nhóm'
        },
        deckType: 'Desktop',
        tags: ['C++17', 'CMake', 'Ninja', 'Linear Algebra', 'CLI'],
        summary: {
            en: 'A zero-dependency command-line utility built from scratch to parse raw 24-bit BMP binary headers, apply pixel-level color filters, and execute matrix-based geometric transformations.',
            vi: 'Công cụ dòng lệnh viết thuần bằng C++17 từ đầu để đọc cấu trúc nhị phân ảnh BMP 24-bit, áp dụng bộ lọc màu từng điểm ảnh và thực hiện các phép biến đổi hình học bằng ma trận.'
        },
        architectureHighlights: [
            {
                en: 'Separates public header interfaces from implementation files across independent math, geometry, and image I/O modules.',
                vi: 'Tách biệt rõ ràng giao diện file tiêu đề khỏi mã nguồn cài đặt theo từng module độc lập về toán học, hình học và đọc ghi tệp ảnh.'
            },
            {
                en: 'Performs binary memory mapping and bilinear pixel interpolation directly without external graphics libraries.',
                vi: 'Thao tác trực tiếp trên vùng nhớ nhị phân và nội suy song tuyến tính từng điểm ảnh mà không phụ thuộc thư viện đồ họa ngoài.'
            }
        ],
        role: {
            technical: {
                en: 'Implemented the core geometric transformation, matrix operation, and pixel interpolation modules from scratch.',
                vi: 'Trực tiếp cài đặt từ đầu các module biến đổi hình học, tính toán ma trận và nội suy điểm ảnh.'
            },
            organization: {
                en: 'Initiated the project scope, divided tasks across a five-member team, and standardized the modular build setup.',
                vi: 'Khởi xướng ý tưởng đề tài, phân chia công việc cho nhóm năm thành viên và chuẩn hóa cấu trúc biên dịch theo module.'
            }
        },
        previewImage: null,
        previewLabel: {
            en: '[ PREVIEW · BEFORE / AFTER & CLI OUTPUT ]',
            vi: '[ XEM TRƯỚC · SO SÁNH ẢNH & GIAO DIỆN CLI ]'
        },
        previewLabelShort: {
            en: '[ PREVIEW · BMP24 ]',
            vi: '[ XEM TRƯỚC · BMP24 ]'
        },
        previewAlt: {
            en: 'Before and after comparison of BMP24 Processor geometric transformations alongside command-line output',
            vi: 'So sánh kết quả biến đổi hình học của BMP24 Processor kèm giao diện dòng lệnh'
        },
        githubUrl: 'https://github.com/TTNguyen2505/bmp24-processor',
        secondaryAction: {
            labelKey: 'downloadRelease',
            url: 'https://github.com/TTNguyen2505/bmp24-processor/releases'
        }
    },
    {
        id: 'wordsprint',
        thumbnailIcon: 'cards',
        shortTitle: 'WordSprint',
        title: 'WordSprint',
        classification: {
            en: 'Offline Windows Vocabulary Puzzle Game · Academic Team Project',
            vi: 'Ứng dụng luyện từ vựng tiếng Anh trên Windows · Đồ án nhóm môn Lập trình hướng đối tượng'
        },
        classificationShort: {
            en: 'Windows Vocab Game · Academic Team Project',
            vi: 'Game từ vựng Windows · Đồ án nhóm'
        },
        deckType: 'Desktop',
        tags: ['C++20', 'Qt 6', 'React 19', 'TypeScript', 'SQLite'],
        summary: {
            en: 'An offline desktop vocabulary game pairing a native C++ backend with a modern web interface to turn CEFR word practice into timed puzzle challenges.',
            vi: 'Ứng dụng luyện từ vựng tiếng Anh ngoại tuyến trên Windows, kết hợp lõi xử lý C++ thuần với giao diện web hiện đại để biến việc ôn tập từ vựng chuẩn CEFR thành thử thách giải đố tính giờ.'
        },
        architectureHighlights: [
            {
                en: 'Bridges a native desktop shell and local relational database with an interactive web interface through bidirectional IPC channels.',
                vi: 'Kết nối lõi ứng dụng desktop và cơ sở dữ liệu cục bộ với tầng giao diện tương tác thông qua kênh giao tiếp hai chiều.'
            },
            {
                en: 'Decouples game state, timed scoring rules, and dictionary queries from visual presentation components.',
                vi: 'Tách bạch logic trạng thái trò chơi, quy tắc tính điểm và truy vấn từ điển khỏi các thành phần hiển thị giao diện.'
            }
        ],
        role: {
            technical: {
                en: 'Selected the hybrid desktop-web architecture, designed the end-to-end interface, and built reusable frontend components wired to the native backend.',
                vi: 'Lựa chọn kiến trúc lai desktop-web, thiết kế toàn bộ giao diện người dùng và phát triển các thành phần hiển thị kết nối với lõi xử lý phía dưới.'
            },
            organization: {
                en: 'Established repository conventions, branching workflows, and integration guidelines for the development team.',
                vi: 'Thiết lập quy ước tổ chức mã nguồn, luồng làm việc nhóm và quy chuẩn tích hợp cho các thành viên.'
            }
        },
        previewImage: null,
        previewLabel: {
            en: '[ PREVIEW · WORDSPRINT GAMEPLAY ]',
            vi: '[ XEM TRƯỚC · GIAO DIỆN WORDSPRINT ]'
        },
        previewLabelShort: {
            en: '[ PREVIEW · WORDSPRINT ]',
            vi: '[ XEM TRƯỚC · WORDSPRINT ]'
        },
        previewAlt: {
            en: 'WordSprint gameplay screen showing vocabulary puzzle cards and stage timer',
            vi: 'Màn hình chơi WordSprint hiển thị thẻ giải đố từ vựng và đồng hồ đếm ngược'
        },
        githubUrl: 'https://github.com/TTNguyen2505/wordsprint',
        secondaryAction: {
            labelKey: 'downloadRelease',
            url: 'https://github.com/TTNguyen2505/wordsprint/releases'
        }
    },
    {
        id: 'personal-portfolio',
        thumbnailIcon: 'web',
        shortTitle: 'Portfolio',
        title: 'Portfolio',
        classification: {
            en: 'Bilingual Developer Portfolio Template · Personal Project',
            vi: 'Mẫu Portfolio lập trình viên song ngữ · Dự án cá nhân'
        },
        classificationShort: {
            en: 'Bilingual Portfolio · Personal Project',
            vi: 'Portfolio song ngữ · Dự án cá nhân'
        },
        deckType: 'Web App',
        tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        summary: {
            en: 'An English-first bilingual portfolio engineered with strict separation between structured domain content, localized interface dictionaries, and semantic design tokens.',
            vi: 'Website portfolio song ngữ ưu tiên tiếng Anh được tổ chức tách bạch giữa dữ liệu nội dung, từ điển giao diện đa ngôn ngữ và hệ thống biến thiết kế.'
        },
        architectureHighlights: [
            {
                en: 'Layers profile, project, and roadmap content models separately from localized UI strings for effortless content updates.',
                vi: 'Phân tách dữ liệu hồ sơ, dự án và lộ trình khỏi chuỗi văn bản giao diện để thuận tiện cập nhật và mở rộng.'
            },
            {
                en: 'Implements a multi-tier semantic token system to keep typography, spacing, and surface colors consistent across breakpoints.',
                vi: 'Áp dụng hệ thống biến thiết kế phân tầng giúp đồng bộ kiểu chữ, khoảng cách và màu sắc trên mọi kích thước màn hình.'
            }
        ],
        role: {
            technical: {
                en: 'Architected the bilingual routing, modular content layer, and semantic design token system.',
                vi: 'Thiết kế cấu trúc định tuyến đa ngôn ngữ, tầng dữ liệu tách lớp và hệ thống biến giao diện.'
            },
            organization: {
                en: 'Authored concise content specifications so the template can be reused cleanly across personal and team profiles.',
                vi: 'Xây dựng bộ tài liệu đặc tả nội dung gọn gàng để mẫu giao diện có thể tái sử dụng thuận tiện cho cá nhân và nhóm.'
            }
        },
        previewImage: null,
        previewLabel: {
            en: '[ PREVIEW · PORTFOLIO HOMEPAGE ]',
            vi: '[ XEM TRƯỚC · TRANG CHỦ PORTFOLIO ]'
        },
        previewLabelShort: {
            en: '[ PREVIEW · PORTFOLIO ]',
            vi: '[ XEM TRƯỚC · PORTFOLIO ]'
        },
        previewAlt: {
            en: 'Portfolio homepage showcasing technical foundations and featured projects',
            vi: 'Giao diện trang chủ Portfolio hiển thị nền tảng kỹ thuật và các dự án nổi bật'
        },
        githubUrl: 'https://github.com/TTNguyen2505/portfolio-v2',
        secondaryAction: {
            labelKey: 'visitLiveSite',
            url: 'https://github.com/TTNguyen2505/portfolio-v2'
        }
    }
]

/** Formats a zero-based index into a two-digit label (e.g. `0` → `"01"`). */
export function formatProjectIndex(index: number) {
    return String(index + 1).padStart(2, '0')
}
