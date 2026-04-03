// 摄影作品数据
export interface Project {
  id: number
  title: string
  description: string
  category: string
  image: string
  date: string
  likes: number
  views: number
}

export const projects: Project[] = [
  {
    id: 1,
    title: '城市黄昏',
    description: '城市天际线在黄昏时分的美丽景色，金色的阳光洒在高楼大厦上，创造出梦幻般的氛围。',
    category: '风光',
    image: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    date: '2024-03-15',
    likes: 128,
    views: 1024
  },
  {
    id: 2,
    title: '人像写真',
    description: '室内人像摄影，利用自然光和阴影创造出柔和的氛围，展现模特的自然美。',
    category: '人像',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    date: '2024-03-10',
    likes: 96,
    views: 856
  },
  {
    id: 3,
    title: '街头瞬间',
    description: '城市街头的精彩瞬间，捕捉日常生活中的真实情感和互动。',
    category: '街拍',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    date: '2024-03-05',
    likes: 156,
    views: 1240
  },
  {
    id: 4,
    title: '自然风光',
    description: '壮丽的自然景观，山脉、湖泊和森林的完美结合，展现大自然的鬼斧神工。',
    category: '风光',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    date: '2024-02-28',
    likes: 203,
    views: 1876
  },
  {
    id: 5,
    title: '时尚人像',
    description: '时尚风格的人像摄影，结合现代服装和创意构图，展现时尚与艺术的融合。',
    category: '人像',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    date: '2024-02-20',
    likes: 142,
    views: 1135
  },
  {
    id: 6,
    title: '城市夜景',
    description: '城市夜晚的繁华景象，霓虹灯闪烁，车流不息，展现城市的活力与魅力。',
    category: '风光',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    date: '2024-02-15',
    likes: 189,
    views: 1567
  }
]
