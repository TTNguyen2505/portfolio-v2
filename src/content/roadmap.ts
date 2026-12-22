import type {LocalizedText} from './projects'

export type Milestone = {
    id: 'fundamentals' | 'production' | 'architecture'
    period: string
    imageSrc: string
    imageAlt: LocalizedText
    title: LocalizedText
    description: LocalizedText
}

export const roadmap: Milestone[] = [
    {
        id: 'fundamentals',
        period: '2026 – 2027',
        imageSrc: '/Image/milestone-fundamentals.jpg',
        imageAlt: {
            en: 'Technical blueprint diagram showing data structures, memory blocks, and core computing layers',
            vi: 'Sơ đồ kỹ thuật minh họa cấu trúc dữ liệu, khối bộ nhớ và các tầng tính toán cốt lõi'
        },
        title: {
            en: 'CS Fundamentals & Engineering Internship',
            vi: 'Nền tảng Khoa học Máy tính & Thực tập Kỹ thuật'
        },
        description: {
            en: 'Complete my Information Technology degree at UTC2 and join an engineering team as an Intern or Fresher. Deepen data structures, algorithms, operating systems, and networking while using AI to speed up documentation reading and code verification.',
            vi: 'Hoàn thiện chương trình Công nghệ thông tin tại UTC2 và gia nhập đội ngũ kỹ thuật ở vị trí Intern hoặc Fresher. Đào sâu cấu trúc dữ liệu, giải thuật, hệ điều hành và mạng máy tính, đồng thời tận dụng AI để tăng tốc đọc hiểu tài liệu và kiểm chứng mã nguồn.'
        }
    },
    {
        id: 'production',
        period: '2027 – 2028',
        imageSrc: '/Image/milestone-production.jpg',
        imageAlt: {
            en: 'Technical blueprint diagram showing API pipelines, relational databases, and layered web and mobile interfaces',
            vi: 'Sơ đồ kỹ thuật minh họa luồng API, cơ sở dữ liệu quan hệ và các tầng giao diện web và di động'
        },
        title: {
            en: 'Production Ownership & Full-Stack Execution',
            vi: 'Làm chủ Quy trình Sản xuất Phần mềm'
        },
        description: {
            en: 'Transition from academic prototypes to live production systems. Take end-to-end responsibility across backend APIs, relational databases, and frontend interfaces backed by automated tests.',
            vi: 'Chuyển dịch từ đồ án học thuật sang hệ thống vận hành thực tế. Đảm nhận trọn vẹn từ thiết kế API phía máy chủ, cơ sở dữ liệu quan hệ đến giao diện người dùng kèm kiểm thử tự động.'
        }
    },
    {
        id: 'architecture',
        period: '2028 – 2029',
        imageSrc: '/Image/milestone-architecture.jpg',
        imageAlt: {
            en: 'Technical blueprint diagram showing distributed microservices, vector embedding clusters, and an application interface layer',
            vi: 'Sơ đồ kỹ thuật minh họa kiến trúc microservice phân tán, cụm vector embedding và tầng giao diện ứng dụng'
        },
        title: {
            en: 'System Architecture & AI-Integrated Workflows',
            vi: 'Kiến trúc Hệ thống & Tích hợp Quy trình AI'
        },
        description: {
            en: 'Focus on backend performance, distributed system patterns, and integrating large language model workflows and semantic search into reliable user-facing products.',
            vi: 'Tập trung tối ưu hiệu năng hệ thống, kiến trúc phân tán và tích hợp các luồng xử lý mô hình ngôn ngữ lớn cùng tìm kiếm ngữ nghĩa vào sản phẩm thực tế.'
        }
    }
]
