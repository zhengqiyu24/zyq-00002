import type { Collection, CollectionType } from '@/types'

const collections: Collection[] = [
  {
    id: 'col-001',
    name: '青花瓷瓶',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20chinese%20blue%20and%20white%20porcelain%20vase%20with%20traditional%20floral%20patterns%20elegant%20museum%20display%20white%20background&image_size=portrait_4_3',
    dynasty: '明代',
    type: '瓷器',
    description: '明代青花瓷以其细腻的工艺和典雅的纹饰著称，此瓶采用钴蓝料绘制缠枝花卉图案，釉色温润如玉，造型端庄大气，是明代青花瓷中的精品之作。',
    material: '瓷土'
  },
  {
    id: 'col-002',
    name: '青铜方鼎',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20chinese%20bronze%20square%20ding%20tripod%20with%20intricate%20carvings%20shang%20dynasty%20style%20museum%20exhibition%20dark%20background&image_size=portrait_4_3',
    dynasty: '商代',
    type: '青铜器',
    description: '青铜方鼎是商代青铜器的代表作，器身厚重，纹饰精美，鼎足粗壮有力，象征着权力与地位。此鼎器形规整，铸造工艺精湛，具有极高的历史价值。',
    material: '青铜'
  },
  {
    id: 'col-003',
    name: '玉如意',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20chinese%20jade%20ruyi%20scepter%20with%20carved%20patterns%20white%20jade%20elegant%20traditional%20chinese%20artifact%20soft%20lighting&image_size=portrait_4_3',
    dynasty: '清代',
    type: '玉器',
    description: '玉如意是中国传统吉祥器物，象征万事如意。此件玉如意以和田白玉雕琢而成，质地温润，工艺精湛，如意头部雕刻吉祥图案，寓意美好。',
    material: '和田玉'
  },
  {
    id: 'col-004',
    name: '书法卷轴',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20chinese%20calligraphy%20scroll%20with%20traditional%20chinese%20characters%20ink%20on%20rice%20paper%20elegant%20display%20warm%20lighting&image_size=portrait_4_3',
    dynasty: '宋代',
    type: '书画',
    description: '宋代书法以尚意著称，此卷轴为宋代名家墨迹，笔势流畅，气韵生动，展现了宋代文人书法的艺术魅力。卷轴装裱精美，保存完好。',
    material: '宣纸、墨'
  },
  {
    id: 'col-005',
    name: '紫砂壶',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20chinese%20yixing%20purple%20clay%20teapot%20with%20carved%20bamboo%20pattern%20minimalist%20elegant%20tea%20ceremony%20item&image_size=portrait_4_3',
    dynasty: '清代',
    type: '陶器',
    description: '紫砂壶是中国传统茶具中的珍品，以宜兴紫砂泥制成，透气性好，泡茶不失原味。此壶造型古朴典雅，壶身雕刻竹纹，寓意高洁。',
    material: '紫砂泥'
  },
  {
    id: 'col-006',
    name: '丝绸刺绣',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20chinese%20silk%20embroidery%20with%20colorful%20peacock%20and%20flower%20patterns%20traditional%20needlework%20luxurious%20fabric&image_size=portrait_4_3',
    dynasty: '清代',
    type: '丝织',
    description: '中国刺绣历史悠久，针法繁多。此件丝绸刺绣以五彩丝线绣制孔雀开屏图案，色彩艳丽，栩栩如生，体现了清代刺绣工艺的高超水平。',
    material: '丝绸、丝线'
  },
  {
    id: 'col-007',
    name: '石雕佛像',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20chinese%20stone%20carved%20buddha%20statue%20serene%20expression%20tang%20dynasty%20style%20weathered%20stone%20texture&image_size=portrait_4_3',
    dynasty: '唐代',
    type: '石雕',
    description: '唐代佛像雕刻艺术达到了鼎盛时期，此尊石雕佛像面相丰满，神情安详，衣纹流畅自然，展现了唐代造像艺术的高超水平。',
    material: '石材'
  },
  {
    id: 'col-008',
    name: '木雕屏风',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20chinese%20wooden%20carved%20screen%20with%20landscape%20scenes%20intricate%20woodwork%20asian%20furniture%20detail&image_size=portrait_4_3',
    dynasty: '明代',
    type: '木器',
    description: '木雕屏风是中国传统家具中的精品，此件屏风以优质硬木雕刻山水人物图案，雕刻精细入微，层次分明，展现了明代木雕工艺的精湛技艺。',
    material: '硬木'
  },
  {
    id: 'col-009',
    name: '景泰蓝花瓶',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20cloisonne%20vase%20with%20enamel%20flowers%20and%20birds%20colorful%20traditional%20craftsmanship%20elegant%20decor&image_size=portrait_4_3',
    dynasty: '清代',
    type: '珐琅',
    description: '景泰蓝又称铜胎掐丝珐琅，是中国传统工艺瑰宝。此花瓶以铜为胎，以丝为骨，珐琅彩釉色泽艳丽，图案精美，是清代景泰蓝工艺的代表作品。',
    material: '铜、珐琅'
  },
  {
    id: 'col-010',
    name: '古钱币',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20chinese%20coins%20collection%20bronze%20and%20silver%20coins%20with%20chinese%20characters%20historical%20currency%20display&image_size=portrait_4_3',
    dynasty: '汉代',
    type: '钱币',
    description: '汉代钱币以五铢钱最为著名，此组钱币保存完好，钱文清晰，反映了汉代的经济状况和货币制度，具有重要的历史研究价值。',
    material: '青铜'
  },
  {
    id: 'col-011',
    name: '古琴',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20chinese%20guqin%20ancient%20string%20instrument%20with%20seven%20strings%20elegant%20wooden%20craftsmanship%20zen%20style&image_size=portrait_4_3',
    dynasty: '唐代',
    type: '乐器',
    description: '古琴是中国最古老的弹拨乐器之一，被誉为"琴棋书画"四艺之首。此琴选材精良，制作考究，音色优美，是唐代古琴中的珍品。',
    material: '桐木、梓木'
  },
  {
    id: 'col-012',
    name: '印章',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ancient%20chinese%20seal%20stamp%20carved%20jade%20or%20stone%20with%20chinese%20characters%20traditional%20calligraphy%20art&image_size=portrait_4_3',
    dynasty: '元代',
    type: '印章',
    description: '印章在中国文化中具有重要地位，是身份和权力的象征。此印章以寿山石雕刻而成，印文古朴苍劲，雕刻精美，是元代篆刻艺术的代表作品。',
    material: '寿山石'
  }
]

const types: CollectionType[] = [
  { id: 'all', name: '全部' },
  { id: '瓷器', name: '瓷器' },
  { id: '青铜器', name: '青铜器' },
  { id: '玉器', name: '玉器' },
  { id: '书画', name: '书画' },
  { id: '陶器', name: '陶器' },
  { id: '丝织', name: '丝织' },
  { id: '石雕', name: '石雕' },
  { id: '木器', name: '木器' },
  { id: '珐琅', name: '珐琅' },
  { id: '钱币', name: '钱币' },
  { id: '乐器', name: '乐器' },
  { id: '印章', name: '印章' }
]

export async function getCollections(type?: string): Promise<Collection[]> {
  await new Promise(resolve => setTimeout(resolve, 300))
  if (!type || type === 'all') {
    return collections
  }
  return collections.filter(item => item.type === type)
}

export async function getCollectionById(id: string): Promise<Collection | undefined> {
  await new Promise(resolve => setTimeout(resolve, 200))
  return collections.find(item => item.id === id)
}

export async function getCollectionTypes(): Promise<CollectionType[]> {
  await new Promise(resolve => setTimeout(resolve, 100))
  return types
}

export async function searchCollections(keyword: string): Promise<Collection[]> {
  await new Promise(resolve => setTimeout(resolve, 200))
  const lowerKeyword = keyword.toLowerCase()
  return collections.filter(
    item =>
      item.name.toLowerCase().includes(lowerKeyword) ||
      item.dynasty.toLowerCase().includes(lowerKeyword) ||
      item.description.toLowerCase().includes(lowerKeyword)
  )
}
