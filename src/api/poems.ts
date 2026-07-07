import type { Poem, PoemCategory } from '@/types'

const poems: Poem[] = [
  {
    id: 'poem-001',
    title: '静夜思',
    author: '李白',
    dynasty: '唐代',
    content: ['床前明月光', '疑是地上霜', '举头望明月', '低头思故乡'],
    annotation: '这首诗写的是在寂静的月夜思念家乡的感受。诗的前两句写诗人在作客他乡的特定环境中一刹那间产生的错觉，后两句通过动作神态的刻画，深化思乡之情。',
    category: '思乡'
  },
  {
    id: 'poem-002',
    title: '春晓',
    author: '孟浩然',
    dynasty: '唐代',
    content: ['春眠不觉晓', '处处闻啼鸟', '夜来风雨声', '花落知多少'],
    annotation: '这首诗是诗人隐居鹿门山时所作，意境十分优美。诗人抓住春天的早晨刚刚醒来时的一瞬间展开联想，描绘了一幅春天早晨绚丽的图景，抒发了诗人热爱春天、珍惜春光的美好心情。',
    category: '写景'
  },
  {
    id: 'poem-003',
    title: '登鹳雀楼',
    author: '王之涣',
    dynasty: '唐代',
    content: ['白日依山尽', '黄河入海流', '欲穷千里目', '更上一层楼'],
    annotation: '这首诗写诗人在登高望远中表现出来的不凡的胸襟抱负，反映了盛唐时期人们积极向上的进取精神。',
    category: '哲理'
  },
  {
    id: 'poem-004',
    title: '悯农',
    author: '李绅',
    dynasty: '唐代',
    content: ['锄禾日当午', '汗滴禾下土', '谁知盘中餐', '粒粒皆辛苦'],
    annotation: '这首诗描绘了在烈日当空的正午农民田里劳作的景象，概括地表现了农民终年辛勤劳动的生活，最后以语近意深的格言式警句，表达了诗人对农民真挚的同情。',
    category: '民生'
  },
  {
    id: 'poem-005',
    title: '望庐山瀑布',
    author: '李白',
    dynasty: '唐代',
    content: ['日照香炉生紫烟', '遥看瀑布挂前川', '飞流直下三千尺', '疑是银河落九天'],
    annotation: '这首诗形象地描绘了庐山瀑布雄奇壮丽的景色，反映了诗人对祖国大好河山的无限热爱。',
    category: '写景'
  },
  {
    id: 'poem-006',
    title: '江雪',
    author: '柳宗元',
    dynasty: '唐代',
    content: ['千山鸟飞绝', '万径人踪灭', '孤舟蓑笠翁', '独钓寒江雪'],
    annotation: '柳宗元笔下的山水诗有个显著的特点，那就是把客观境界写得比较幽僻，而诗人的主观的心情则显得比较寂寞，甚至有时不免过于孤独，过于冷清，不带一点人间烟火气。',
    category: '写景'
  },
  {
    id: 'poem-007',
    title: '游子吟',
    author: '孟郊',
    dynasty: '唐代',
    content: ['慈母手中线', '游子身上衣', '临行密密缝', '意恐迟迟归', '谁言寸草心', '报得三春晖'],
    annotation: '这首诗艺术地再现了人所共感的平凡而又伟大的人性美，所以千百年来赢得了无数读者强烈的共鸣。直到清朝，溧阳有两位诗人又吟出了这样的诗句：父书空满筐，母线萦我襦（史骐生）。',
    category: '亲情'
  },
  {
    id: 'poem-008',
    title: '相思',
    author: '王维',
    dynasty: '唐代',
    content: ['红豆生南国', '春来发几枝', '愿君多采撷', '此物最相思'],
    annotation: '这首诗是青年王维所作的一首相思诗，诗中用红豆作为象征物，表达了对友人的深切思念之情。',
    category: '友情'
  },
  {
    id: 'poem-009',
    title: '早发白帝城',
    author: '李白',
    dynasty: '唐代',
    content: ['朝辞白帝彩云间', '千里江陵一日还', '两岸猿声啼不住', '轻舟已过万重山'],
    annotation: '这首诗是李白在流放途中遇赦返回时创作的，全诗充满了轻快喜悦的心情，表现了诗人对自由的向往。',
    category: '写景'
  },
  {
    id: 'poem-010',
    title: '绝句',
    author: '杜甫',
    dynasty: '唐代',
    content: ['两个黄鹂鸣翠柳', '一行白鹭上青天', '窗含西岭千秋雪', '门泊东吴万里船'],
    annotation: '这首绝句一句一景，但又融而为一，其中起联结作用的正是诗人内心的心绪。表面上表现的是生机盎然的画面，而在欢快明亮的景象内，却寄托着诗人对时光流逝、孤独而无聊的失落之意。',
    category: '写景'
  },
  {
    id: 'poem-011',
    title: '枫桥夜泊',
    author: '张继',
    dynasty: '唐代',
    content: ['月落乌啼霜满天', '江枫渔火对愁眠', '姑苏城外寒山寺', '夜半钟声到客船'],
    annotation: '这首七绝以一愁字统起。前二句意象密集：落月、啼乌、满天霜、江枫、渔火、不眠人，造成一种意韵浓郁的审美情境。后二句意象疏朗：城、寺、船、钟声，是一种空灵旷远的意境。',
    category: '羁旅'
  },
  {
    id: 'poem-012',
    title: '出塞',
    author: '王昌龄',
    dynasty: '唐代',
    content: ['秦时明月汉时关', '万里长征人未还', '但使龙城飞将在', '不教胡马度阴山'],
    annotation: '这是一首著名的边塞诗，表现了诗人希望起任良将，早日平息边塞战事，使人民过着安定的生活。',
    category: '边塞'
  }
]

const categories: PoemCategory[] = [
  { id: 'all', name: '全部' },
  { id: '思乡', name: '思乡' },
  { id: '写景', name: '写景' },
  { id: '哲理', name: '哲理' },
  { id: '民生', name: '民生' },
  { id: '亲情', name: '亲情' },
  { id: '友情', name: '友情' },
  { id: '羁旅', name: '羁旅' },
  { id: '边塞', name: '边塞' }
]

export async function getPoems(category?: string): Promise<Poem[]> {
  await new Promise(resolve => setTimeout(resolve, 300))
  if (!category || category === 'all') {
    return poems
  }
  return poems.filter(poem => poem.category === category)
}

export async function getPoemById(id: string): Promise<Poem | undefined> {
  await new Promise(resolve => setTimeout(resolve, 200))
  return poems.find(poem => poem.id === id)
}

export async function getPoemCategories(): Promise<PoemCategory[]> {
  await new Promise(resolve => setTimeout(resolve, 100))
  return categories
}

export async function searchPoems(keyword: string): Promise<Poem[]> {
  await new Promise(resolve => setTimeout(resolve, 200))
  const lowerKeyword = keyword.toLowerCase()
  return poems.filter(
    poem =>
      poem.title.toLowerCase().includes(lowerKeyword) ||
      poem.author.toLowerCase().includes(lowerKeyword) ||
      poem.content.some(line => line.toLowerCase().includes(lowerKeyword))
  )
}
