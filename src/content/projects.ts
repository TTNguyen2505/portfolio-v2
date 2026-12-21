export type Locale = 'en' | 'vi'

export type LocalizedText = {
    en: string
    vi: string
}

export type Project = {
    id: string
    slug: string
    title: string
    platform: LocalizedText
    category: LocalizedText
    categoryCompact?: LocalizedText
    tags: string[]
    summary: LocalizedText
    architecture: LocalizedText[]
    role: {
        technical: LocalizedText
        organization: LocalizedText
    }
    previewLabel: LocalizedText
    previewAlt: LocalizedText
    thumbnailSrc: string
    thumbnailPosition?: 'top' | 'center'
    sourceUrl: string | null
    releaseUrl: string | null
    liveUrl: string | null
}

export const projects: Project[] = [
    {
        id: 'bmp24-processor',
        slug: 'bmp24-processor',
        title: 'BMP24 Processor',
        platform: {en: 'CLI', vi: 'Dòng lệnh'},
        category: {
            en: 'Command-Line 24-Bit Image Processing Tool · Academic Team Project',
            vi: 'Công cụ xử lý ảnh BMP 24-bit dòng lệnh · Đồ án nhóm môn Cấu trúc dữ liệu & Giải thuật'
        },
        categoryCompact: {
            en: '24-Bit BMP CLI · Academic Team Project',
            vi: 'CLI xử lý BMP 24-bit · Đồ án nhóm'
        },
        tags: ['C++17', 'CMake', 'Ninja', 'Linear Algebra', 'CLI'],
        summary: {
            en: 'A zero-dependency command-line utility built from scratch to parse raw 24-bit BMP binary headers, apply pixel-level color filters, and execute matrix-based geometric transformations.',
            vi: 'Công cụ dòng lệnh viết thuần bằng C++17 từ đầu để đọc cấu trúc nhị phân ảnh BMP 24-bit, áp dụng bộ lọc màu từng điểm ảnh và thực hiện các phép biến đổi hình học bằng ma trận.'
        },
        architecture: [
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
        previewLabel: {
            en: '[ PROJECT PREVIEW · BMP24 PROCESSOR ]',
            vi: '[ HÌNH XEM TRƯỚC · BMP24 PROCESSOR ]'
        },
        previewAlt: {
            en: 'Before and after comparison of BMP24 Processor geometric transformations alongside command-line output',
            vi: 'So sánh kết quả biến đổi hình học của BMP24 Processor kèm giao diện dòng lệnh'
        },
        thumbnailSrc: '/Image/bmp24-processor-thumbnail.jpg',
        sourceUrl: null,
        releaseUrl: null,
        liveUrl: null
    },
    {
        id: 'wordsprint',
        slug: 'wordsprint',
        title: 'WordSprint',
        platform: {en: 'Desktop', vi: 'Máy tính'},
        category: {
            en: 'Offline Windows Vocabulary Puzzle Game · Academic Team Project',
            vi: 'Ứng dụng luyện từ vựng tiếng Anh trên Windows · Đồ án nhóm môn Lập trình hướng đối tượng'
        },
        tags: ['C++20', 'Qt 6', 'React 19', 'TypeScript', 'SQLite'],
        summary: {
            en: 'An offline Windows desktop vocabulary game pairing a native C++20/Qt 6 backend with a React interface to turn CEFR word practice into timed puzzle challenges.',
            vi: 'Ứng dụng game luyện từ vựng tiếng Anh ngoại tuyến trên Windows, kết hợp lõi xử lý C++20/Qt 6 với giao diện React cho các thử thách giải đố tính giờ chuẩn CEFR.'
        },
        architecture: [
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
        previewLabel: {
            en: '[ PROJECT PREVIEW · WORDSPRINT ]',
            vi: '[ HÌNH XEM TRƯỚC · WORDSPRINT ]'
        },
        previewAlt: {
            en: 'WordSprint gameplay screen showing vocabulary puzzle cards and stage timer',
            vi: 'Màn hình chơi WordSprint hiển thị thẻ giải đố từ vựng và đồng hồ đếm ngược'
        },
        thumbnailSrc: '/Image/word-sprint-thumbnail.png',
        sourceUrl: null,
        releaseUrl: null,
        liveUrl: null
    },
    {
        id: 'personal-portfolio',
        slug: 'personal-portfolio',
        title: 'Portfolio',
        platform: {en: 'Web app', vi: 'Ứng dụng web'},
        category: {
            en: 'Bilingual Developer Portfolio Template · Personal Project',
            vi: 'Mẫu Portfolio lập trình viên song ngữ · Dự án cá nhân'
        },
        tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        summary: {
            en: 'An English-first bilingual portfolio engineered with strict separation between structured domain content, localized interface dictionaries, and semantic design tokens.',
            vi: 'Website portfolio song ngữ ưu tiên tiếng Anh được tổ chức tách bạch giữa dữ liệu nội dung, từ điển giao diện đa ngôn ngữ và hệ thống biến thiết kế.'
        },
        architecture: [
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
        previewLabel: {
            en: '[ PROJECT PREVIEW · PERSONAL PORTFOLIO ]',
            vi: '[ HÌNH XEM TRƯỚC · PORTFOLIO CÁ NHÂN ]'
        },
        previewAlt: {
            en: 'Portfolio homepage showing the hero introduction, language switcher, navigation menu, and showcase gallery',
            vi: 'Giao diện trang chủ Portfolio hiển thị phần giới thiệu, nút chuyển ngôn ngữ, menu điều hướng và thư viện ảnh'
        },
        thumbnailSrc: '/Image/portfolio-thumbnail.png',
        thumbnailPosition: 'top',
        sourceUrl: 'https://github.com/TTNguyen2505/portfolio-v2',
        releaseUrl: null,
        liveUrl: null
    }
]

export function getProjectBySlug(slug: string) {
    return projects.find((project) => project.slug === slug)
}

export function getFeaturedProjects(locale: Locale) {
    return projects.map((project) => ({
        slug: project.slug,
        title: project.title,
        platform: project.platform[locale],
        tags: project.tags,
        summary: project.summary[locale],
        previewLabel: project.previewLabel[locale],
        previewAlt: project.previewAlt[locale],
        thumbnailSrc: project.thumbnailSrc,
        thumbnailPosition: project.thumbnailPosition
    }))
}

export type FeaturedProject = ReturnType<typeof getFeaturedProjects>[number]
