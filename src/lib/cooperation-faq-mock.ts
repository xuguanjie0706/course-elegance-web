export type FaqItem = {
  id: string
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'certificate-download',
    question: '课程证书如何下载？',
    answer:
      '完成课程并通过考核后，登录系统进入「我的课程」页面，点击对应课程的「下载证书」按钮即可获取 PDF 格式证书，支持打印与分享。',
  },
  {
    id: 'served-brands',
    question: '君智服务过哪些知名品牌？',
    answer:
      '飞鹤奶粉、波司登、雅迪电动车、小仙炖鲜炖燕窝、公牛集团、樊文花面部护理、名创优品、白象方便面等知名企业',
  },
  {
    id: 'competitor-analysis',
    question: '如何用三角锥分析竞争对手？',
    answer:
      '分析竞争对手的三个核心维度：①心智占领——竞对在用户脑海中代表什么；②能力边界——竞对擅长什么、不擅长什么；③战略意图——竞对下一步会做什么。找到竞对的"不能为"，就是你的机会。',
  },
]
