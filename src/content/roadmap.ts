export type RoadmapLocale = 'en' | 'vi'

export type RoadmapMilestone = {
    id: string
    period: string
    active: boolean
    title: Record<RoadmapLocale, string>
    description: Record<RoadmapLocale, string>
}

export type LocalizedRoadmapMilestone = {
    id: string
    period: string
    active: boolean
    title: string
    description: string
}

export const roadmapMilestones: readonly RoadmapMilestone[] = [
    {
        id: '2026-2027',
        period: '2026 – 2027',
        active: true,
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
        id: '2027-2028',
        period: '2027 – 2028',
        active: false,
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
        id: '2028-2029',
        period: '2028 – 2029',
        active: false,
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

/**
 * Returns localized career roadmap milestones for the requested locale.
 */
export function getLocalizedRoadmap(locale: string): LocalizedRoadmapMilestone[] {
    const resolvedLocale: RoadmapLocale = locale === 'vi' ? 'vi' : 'en'
    return roadmapMilestones.map((milestone) => ({
        id: milestone.id,
        period: milestone.period,
        active: milestone.active,
        title: milestone.title[resolvedLocale],
        description: milestone.description[resolvedLocale]
    }))
}
