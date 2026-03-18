import heroImg from '../assets/hero.png'

export type Project = {
  id: string
  title: string
  description: string
  tech: string[]
  imageSrc: string
}

// 项目数据集中管理：后续只需在这里增删改即可
export const projects: Project[] = [
  {
    id: 'portfolio',
    title: '个人作品集网站',
    description:
      '深色主题的个人作品集，包含关于我、项目展示与联系方式，强调信息层级与动效体验。',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    imageSrc: heroImg,
  },
  {
    id: 'dashboard',
    title: '数据看板（示例）',
    description:
      '可复用组件驱动的仪表盘布局，支持响应式卡片与筛选交互，关注性能与可维护性。',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    imageSrc: heroImg,
  },
  {
    id: 'tooling',
    title: '开发提效工具（示例）',
    description:
      '围绕日常开发流程的自动化小工具集合：脚手架、格式化与校验，降低重复劳动。',
    tech: ['Node.js', 'TypeScript'],
    imageSrc: heroImg,
  },
]

