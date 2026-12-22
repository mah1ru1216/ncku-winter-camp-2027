/**
 * 國立成功大學管理學院「AI 運籌世代營」（NCKU / WINTER CAMP 2027）
 * 集中式網站資料設定檔
 *
 * 日後維護說明：
 * 1. 修改此檔案中的課表、講者、報名連結或照片路徑，首頁與各獨立子頁將自動同步更新。
 * 2. 欲替換真實照片時，請將圖片放入 `public/images/` 資料夾，並將對應欄位的 `imageUrl` 或 `avatarUrl`
 *    改為 `'images/檔名.png'`（留空字串 `""` 時，系統會自動呈現素淨的淺灰工程線框預留框）。
 */

export interface NavItem {
  id: string;
  code: string;
  label: string;
  path: string;
  englishLabel: string;
}

export interface HeroSlide {
  id: string;
  indexLabel: string;
  title: string;
  caption: string;
  /** 填入真實照片路徑（例如 'images/hero-01.png'）；留空則顯示 4:3 預留框 */
  imageUrl: string;
}

export interface KeyFact {
  code: string;
  label: string;
  value: string;
}

export interface PerspectiveItem {
  id: string;
  tag: string;
  title: string;
  description: string;
}

export interface DailyOverviewItem {
  dayLabel: string;
  dateCode: string;
  title: string;
  description: string;
}

export interface ScheduleSession {
  time: string;
  activity: string;
  speakerOrVenue: string;
  isBreak?: boolean;
}

export interface ScheduleDay {
  id: string;
  dateCode: string;
  weekday: string;
  theme: string;
  defaultOpen?: boolean;
  footnote?: string;
  sessions: ScheduleSession[];
}

export interface SpeakerLink {
  label: string;
  url: string;
}

export interface SpeakerHighlight {
  title: string;
  content: string;
  link: SpeakerLink;
}

export interface SpeakerProfile {
  id: string;
  code: string;
  name: string;
  englishName: string;
  titleLines: string[];
  affiliation: string;
  topic: string;
  shortBio: string;
  extendedNote: string;
  email?: string;
  profileLinks: SpeakerLink[];
  highlight: SpeakerHighlight;
  /** 填入真實 1:1 頭像路徑（例如 'images/speaker-01.png'）；留空則顯示 1:1 素淨預留框 */
  avatarUrl: string;
  /** 可選：微調頭像裁切對齊點（預設為 'top'，例如 '50% 35%'） */
  avatarPosition?: string;
}

export interface SessionLecturer {
  name: string;
  title: string;
  affiliation: string;
  bio: string;
  topic: string;
  sessionTime: string;
  profileUrl: string;
  avatarUrl: string;
}

export interface FaqItem {
  id: string;
  code: string;
  question: string;
  answer: string;
  internalLink?: {
    label: string;
    path: string;
  };
}

export const OFFICIAL_LINKS = {
  iim: 'https://iim.ncku.edu.tw/',
  tcm: 'https://tcm.ncku.edu.tw/',
  cge: 'https://cge.ncku.edu.tw/',
  registrationForm:
    'https://docs.google.com/forms/d/e/1FAIpQLScesLp0Bj2fAsqFU3zyROc7m3ONgL_bn9P_-RpHTdYeE4JPvg/viewform?usp=header',
} as const;

export const SITE_META = {
  campCode: 'NCKU / WINTER CAMP 2027',
  title: 'AI 運籌世代營',
  titleLines: ['AI 運籌', '世代營'] as const,
  subtitle: '成功大學管理學院',
  heroQuestion: '資源有限，怎麼做出好決定？',
  heroDescription:
    '走進成功大學管理學院，和隊友一起玩供應鏈遊戲、分析決策案例，再用 AI 和運籌學提出自己的解法。',
  /** 左上角成功大學校徽圖片路徑 */
  emblemImageUrl: 'images/ncku-emblem.png',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', code: '01', label: '首頁', path: '/', englishLabel: 'OVERVIEW' },
  { id: 'registration', code: '02', label: '報名專區', path: '/registration', englishLabel: 'REGISTRATION' },
  { id: 'experience', code: '03', label: '營隊內容', path: '/experience', englishLabel: 'EXPERIENCE' },
  { id: 'speakers', code: '04', label: '主講者介紹', path: '/speakers', englishLabel: 'SPEAKERS' },
  { id: 'program', code: '05', label: '時間表', path: '/program', englishLabel: 'PROGRAM' },
  { id: 'departments', code: '06', label: '成大工資管與交管', path: '/departments', englishLabel: 'IIM & TCM' },
  { id: 'archive-2026', code: '07', label: '2026 營隊介紹', path: '/archive-2026', englishLabel: 'ARCHIVE 2026' },
  { id: 'contact', code: '08', label: '聯絡我們', path: '/contact', englishLabel: 'CONTACT' },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-01',
    indexLabel: '01 / 03',
    title: '2026 營隊活動紀實 01',
    caption: '專題演講與課堂互動實況｜運籌帷幄，決勝千里',
    imageUrl: 'images/hero-01.png',
  },
  {
    id: 'slide-02',
    indexLabel: '02 / 03',
    title: '2026 營隊活動紀實 02',
    caption: '供應鏈啤酒遊戲小組決策模擬與庫存紀錄',
    imageUrl: 'images/hero-02.png',
  },
  {
    id: 'slide-03',
    indexLabel: '03 / 03',
    title: '2026 營隊活動紀實 03',
    caption: '智慧物流實地參訪與全體學員師長合影',
    imageUrl: 'images/hero-03.png',
  },
];

export const KEY_FACTS: KeyFact[] = [
  {
    code: 'DATE',
    label: '活動日期',
    value: '2 月 1 日（一）至 3 日（三）',
  },
  {
    code: 'LOCATION',
    label: '活動地點',
    value: '台南 · 成功大學',
  },
  {
    code: 'PARTICIPANTS',
    label: '參加對象',
    value: '高中生與高中教師',
  },
  {
    code: 'DEADLINE',
    label: '報名期間',
    value: '待公告',
  },
];

export const PERSPECTIVES: PerspectiveItem[] = [
  {
    id: 'students',
    tag: 'TRACK A / HIGH SCHOOL STUDENTS',
    title: '高中生｜試著做決定',
    description:
      '如果下週的訂單突然翻倍，今天該補多少貨？從啤酒遊戲看懂需求預測和庫存的關係，再和隊友上台分享策略，探索工管與資管的差異。',
  },
  {
    id: 'teachers',
    tag: 'TRACK B / HIGH SCHOOL EDUCATORS',
    title: '高中教師｜把案例帶回教室',
    description:
      '觀摩教授如何帶領決策遊戲，蒐集 AI 與運籌教學素材，了解管理學院各系的學習方向，陪學生探索升學選擇。',
  },
];

export const DAILY_OVERVIEW: DailyOverviewItem[] = [
  {
    dayLabel: '第一天｜從猜數字理解策略',
    dateCode: 'DAY 01 · 02.01',
    title: '從猜數字理解策略',
    description:
      '試著猜出全班平均值的三分之二。當每個人都在推測別人怎麼選，你會改變答案嗎？下午再用社群案例，找出影響訊息傳播的因素。',
  },
  {
    dayLabel: '第二天｜用資料決定訂貨量',
    dateCode: 'DAY 02 · 02.02',
    title: '用資料決定訂貨量',
    description:
      '從 AI 與資訊管理入門，透過啤酒遊戲扮演供應鏈中的不同角色，觀察資訊延遲如何影響庫存。',
  },
  {
    dayLabel: '第三天｜提出小組解法',
    dateCode: 'DAY 03 · 02.03',
    title: '提出小組解法',
    description:
      '選一個想改善的問題，說明能用哪些資料、有哪些限制，以及如何用 AI 或運籌方法做決定。各組發表後，由老師講評與頒獎。',
  },
];

export const SCHEDULE_DAYS: ScheduleDay[] = [
  {
    id: 'day-1',
    dateCode: '02.01',
    weekday: '一',
    theme: '運籌入門與社群策略',
    defaultOpen: true,
    sessions: [
      { time: '08:30–08:45', activity: '報到與小組認識彼此', speakerOrVenue: '助教' },
      { time: '08:45–09:15', activity: '開場（介紹本營隊相關事務）', speakerOrVenue: '王逸琳主任' },
      { time: '09:15–10:00', activity: '運籌學入門簡介', speakerOrVenue: '王逸琳主任' },
      { time: '10:00–10:15', activity: '休息', speakerOrVenue: '', isBreak: true },
      { time: '10:15–12:00', activity: '邀請國際學者進行演講', speakerOrVenue: '待公布' },
      { time: '12:00–13:15', activity: '午餐（成功大學）', speakerOrVenue: '', isBreak: true },
      { time: '13:15–15:00', activity: '實驗博弈學：猜一猜平均值的 2/3', speakerOrVenue: '林仁彥教授' },
      { time: '15:00–15:30', activity: '休息與小組討論', speakerOrVenue: '助教', isBreak: true },
      { time: '15:30–17:00', activity: '流量密碼戰：尋找引爆社群的關鍵（3人）', speakerOrVenue: '王逸琳主任' },
    ],
  },
  {
    id: 'day-2',
    dateCode: '02.02',
    weekday: '二',
    theme: 'AI 與供應鏈遊戲',
    defaultOpen: false,
    sessions: [
      { time: '08:30–08:45', activity: '報到', speakerOrVenue: '' },
      { time: '08:45–09:15', activity: '開場（介紹本營隊相關事務）', speakerOrVenue: '' },
      { time: '09:15–10:00', activity: 'AI 與資管入門簡介', speakerOrVenue: '丁顥助理教授' },
      { time: '10:00–10:15', activity: '休息', speakerOrVenue: '', isBreak: true },
      { time: '10:15–12:00', activity: '邀請國際學者進行演講', speakerOrVenue: '待公布' },
      { time: '12:00–13:15', activity: '午餐（成功大學）', speakerOrVenue: '', isBreak: true },
      { time: '13:15–15:00', activity: '時空建築師：關鍵時刻', speakerOrVenue: '王逸琳主任' },
      { time: '15:00–15:30', activity: '休息與小組討論', speakerOrVenue: '助教', isBreak: true },
      { time: '15:30–17:00', activity: '供應鏈介紹：啤酒遊戲（名稱暫定）', speakerOrVenue: '林珮珺教授' },
    ],
  },
  {
    id: 'day-3',
    dateCode: '02.03',
    weekday: '三',
    theme: '分組報告與成果發表',
    defaultOpen: false,
    footnote: '第三天活動於 12:00 結束，不提供午餐。',
    sessions: [
      { time: '08:00–08:30', activity: '報到', speakerOrVenue: '光復校區校門口' },
      { time: '08:30–10:00', activity: '分組報告：規劃想要利用 AI 或 OR 來做的事情', speakerOrVenue: '全部老師' },
      { time: '10:00–10:30', activity: '休息與撰寫心得', speakerOrVenue: '助教', isBreak: true },
      { time: '10:30–12:00', activity: '總結（含評審頒獎、相關科系介紹）', speakerOrVenue: '全部老師' },
    ],
  },
];

export const SPEAKERS: SpeakerProfile[] = [
  {
    id: 'speaker-01',
    code: 'SPEAKER 01',
    name: '何逸人特聘教授',
    englishName: 'Yi-Jen (Ian) Ho',
    titleLines: [
      'Broadway 分析學特聘教授',
      'Broadway Distinguished Professor of Analytics',
    ],
    affiliation: 'Auburn University｜Harbert College of Business',
    topic: '演講主題待正式公告',
    shortBio:
      '研究人工智慧、數位平台與社會之間的關係。他關注人們在網路平台上的互動，以及新科技如何改變使用者的行為。',
    extendedNote: '完整演講主題與摘要將於正式公告後更新。',
    email: 'ian.ho@auburn.edu',
    profileLinks: [
      {
        label: '校方介紹',
        url: 'https://harbert.auburn.edu/directory/ian-ho.html',
      },
    ],
    highlight: {
      title: '訪談摘述｜從商場遊戲到 AI 決策',
      content:
        '何逸人教授回憶，團隊曾在亞洲一座大型商場進行實驗，讓部分顧客玩集徽章、比排名的遊戲，另一些顧客則收到一般折價券。他們發現，遊戲更能讓顧客持續參與。隨著 AI 技術成熟，他開始追問另一個問題：演算法的建議能幫人做出更好的決定嗎？',
      link: {
        label: '奧本大學訪談',
        url: 'https://harbert.auburn.edu/news/2026/08/leading-information-systems-scholar-ho-joins-harbert-faculty.html',
      },
    },
    avatarUrl: 'images/speaker-01.png',
  },
  {
    id: 'speaker-02',
    code: 'SPEAKER 02',
    name: '林雲峰講座教授',
    englishName: 'LIM Yun Fong',
    titleLines: [
      '李光前營運管理講座教授',
      'Lee Kong Chian Professor of Operations Management',
    ],
    affiliation: 'Singapore Management University｜Lee Kong Chian School of Business',
    topic: '演講主題待正式公告',
    shortBio:
      '研究營運管理、庫存與物流，探討零售商如何配置商品、安排配送，在需求變動時兼顧服務品質與成本。',
    extendedNote: '完整演講主題與摘要將於正式公告後更新。',
    email: 'yflim@smu.edu.sg',
    profileLinks: [
      {
        label: '教師資料',
        url: 'https://faculty.smu.edu.sg/profile/lim-yun-fong-1876',
      },
    ],
    highlight: {
      title: '訪談摘述｜從羽球場到倉庫',
      content:
        '林雲峰教授在馬來西亞的小鎮長大，曾代表家鄉所在的州參加全國羽球賽，兒時夢想是當職業球員。如今研究電商物流的他說，每次收到網購包裹，都更能體會倉庫人員和配送員在幕後付出的心力。',
      link: {
        label: '新加坡管理大學訪談',
        url: 'https://masters.smu.edu.sg/programme/msc_in_management/community-stories/electricity_and_ethics_of_operations_management',
      },
    },
    avatarUrl: 'images/speaker-02.png',
  },
  {
    id: 'speaker-03',
    code: 'SPEAKER 03',
    name: '王逸琳教授兼系主任',
    englishName: 'I-Lin Wang',
    titleLines: ['工業與資訊管理學系教授兼系主任'],
    affiliation: '國立成功大學｜工業與資訊管理學系',
    topic: '運籌學入門簡介 ／ 流量密碼戰 ／ 時空建築師：關鍵時刻',
    shortBio:
      '研究最佳化演算法，應用領域涵蓋物流運輸、排程與調度。當時間與資源有限時，如何從許多可行方案中找出更好的安排，是這類研究的核心問題。',
    extendedNote:
      '帶領第一天「運籌學入門簡介」、「流量密碼戰：尋找引爆社群的關鍵」及第二天「時空建築師：關鍵時刻」主題課程。',
    profileLinks: [
      {
        label: '教師資料',
        url: 'https://iim.ncku.edu.tw/p/412-1138-20096.php?Lang=zh-tw',
      },
      {
        label: '成功大學研究成果',
        url: 'https://researchoutput.ncku.edu.tw/zh/persons/i-lin-wang/',
      },
    ],
    highlight: {
      title: '個人履歷摘述｜帶學生挑戰鐵路難題',
      content:
        '王逸琳教授是成大航太系學士，跨至作業研究／工業工程領域，曾在日本富士通研究所設計光纖網路的路由演算法，也在新加坡參與亞太空運物流研究。2010–2019 十年間，他七度帶領剛入學的碩士生參加國際鐵路應用解題競賽，獲得七次獎項。',
      link: {
        label: 'INFORMS解題競賽',
        url: 'https://news-secr.ncku.edu.tw/p/404-1037-200069.php',
      },
    },
    avatarUrl: 'images/speaker-03.png',
  },
  {
    id: 'speaker-04',
    code: 'SPEAKER 04',
    name: '林珮珺教授',
    englishName: 'Pei-Chun Lin',
    titleLines: ['交通管理科學系專任教授'],
    affiliation: '國立成功大學｜交通管理科學系',
    topic: '供應鏈介紹：啤酒遊戲（名稱暫定）',
    shortBio:
      '專長為供應鏈管理與物流資訊系統，關注企業如何運用訂單、庫存和運輸資訊，協調從供應商到消費者之間的物流作業。',
    extendedNote:
      '帶領第二天下午「供應鏈介紹：啤酒遊戲（名稱暫定）」，引導學員體驗供應鏈長鞭效應與庫存訂貨決策。',
    profileLinks: [
      {
        label: '系所師資',
        url: 'https://tm.ncku.edu.tw/p/426-1172-5.php?Lang=zh-tw',
      },
      {
        label: '研究成果',
        url: 'https://radb.ncku.edu.tw/Personal_Report/profile.php?s=OTQwODAwNjthbGw7OzE7cGVyc29uYWxfcmVwb3J0X2Nzc18x',
      },
    ],
    highlight: {
      title: '研究案例｜碼頭搬遷會改變多少碳排放？',
      content:
        '林珮珺教授與研究團隊以高雄港為例，比較貨櫃碼頭搬遷前後，貨櫃船和拖車產生的排放。這項研究把海上航行和陸上運輸放在一起看，探討改變碼頭位置對環境的影響。',
      link: {
        label: '高雄港研究論文',
        url: 'https://www.sciencedirect.com/science/article/pii/S2210539525001452',
      },
    },
    avatarUrl: 'images/speaker-04.png',
    avatarPosition: '50% 35%',
  },
  {
    id: 'speaker-05',
    code: 'SPEAKER 05',
    name: '林仁彥教授',
    englishName: 'Jen-Yen Lin',
    titleLines: ['工業與資訊管理學系教授'],
    affiliation: '國立成功大學｜工業與資訊管理學系',
    topic: '實驗博弈學：猜一猜平均值的 2/3',
    shortBio:
      '研究供應鏈管理、排程與存貨系統，運用數學規劃與最佳化理論，分析何時補貨、如何安排生產順序等管理問題。',
    extendedNote:
      '帶領第一天下午「實驗博弈學：猜一猜平均值的 2/3」，從互動實驗解析策略推論與群體決策行為。',
    profileLinks: [
      {
        label: '教師資料',
        url: 'https://iim.ncku.edu.tw/p/412-1138-28911.php?Lang=zh-tw',
      },
    ],
    highlight: {
      title: '研究案例｜哪些客戶適合一起補貨？',
      content:
        '林仁彥教授與共同作者研究如何把配送分區和聯合補貨一起規劃。以多家門市為例，有些店距離近，卻在不同時間缺貨。安排補貨時，既要考慮哪些店分在同一區，也要決定哪些訂單適合一起送。',
      link: {
        label: '成功大學研究成果',
        url: 'https://researchoutput.ncku.edu.tw/zh/persons/jen-yen-lin/',
      },
    },
    avatarUrl: 'images/speaker-05.jpg',
  },
];

/** 課表內列出的專題引導教師（供「主講者介紹」子頁延伸檢索） */
export const SESSION_LECTURERS: SessionLecturer[] = [
  {
    name: '丁顥助理教授',
    title: '工業與資訊管理學系助理教授',
    affiliation: '國立成功大學｜工業與資訊管理學系',
    bio: '專長於人工智慧、智慧節能減碳、物聯網與智慧醫療等跨域應用，致力於以AI技術推動淨零碳排與永續發展。',
    topic: 'AI 與資管入門簡介',
    sessionTime: '02.02（二）09:15–10:00',
    profileUrl: 'https://iim.ncku.edu.tw/p/412-1138-31362.php?Lang=zh-tw',
    avatarUrl: 'images/lecturer-ding.png',
  },
];

export const REGISTRATION_INFO = {
  sectionCode: '04 / REGISTRATION',
  heading: '報名資訊與線上表單',
  subtitle: '高中生與高中教師皆請填寫同一份線上報名表單完成報名，報名期限待公告。',
  deadlineBadge: '報名期限：待公告',
  formUrl: OFFICIAL_LINKS.registrationForm,
  formPanelTitle: '高中生・高中教師 線上報名表單',
  formPanelDescription:
    '點擊按鈕前往 Google 表單填寫（新分頁開啟），送出前請確認已選擇正確身分別。',
  formCtaLabel: '前往填寫報名表單',
  tracks: [
    {
      id: 'student',
      accentColor: '#1D4ED8',
      label: '高中生',
      metric: 'NT$ 1,000',
      metricUnit: '每位學員',
      rows: [
        { label: '費用說明', value: '每位學員新臺幣 1,000 元' },
        { label: '供餐資訊', value: '包含第一天（2/1）及第二天（2/2）午餐；第三天不提供午餐' },
        {
          label: '報名方式',
          value: '報名分為兩階段：先填寫同一份線上報名表單（初步報名資料），錄取後再依通知補齊資料',
        },
        { label: '報名期限', value: '待公告' },
      ],
    },
    {
      id: 'teacher',
      accentColor: '#0F296B',
      label: '高中教師',
      metric: '免費',
      metricUnit: '免報名費',
      rows: [
        { label: '費用說明', value: '教師免報名費' },
        { label: '供餐資訊', value: '包含第一天（2/1）及第二天（2/2）午餐；第三天不提供午餐' },
        {
          label: '報名方式',
          value: '報名分為兩階段：先填寫同一份線上報名表單（初步報名資料），錄取後再依通知補齊資料',
        },
        { label: '報名期限', value: '待公告' },
      ],
    },
  ],
  steps: [
    {
      code: '01',
      title: '填寫線上表單',
      detail: '高中生與高中教師統一由下方表單送出',
    },
    {
      code: '02',
      title: '通知與後續資料',
      detail: '錄取後皆依通知補齊相關報名資料',
    },
    {
      code: '03',
      title: '報到參與營隊',
      detail: '2027.02.01 — 02.03 於成功大學舉辦',
    },
  ],
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-lunch',
    code: 'Q01',
    question: '營隊費用包含哪幾天的午餐？',
    answer:
      '第一天（2/1）及第二天（2/2）皆提供午餐（高中生報名費每位新臺幣 1,000 元；高中教師免報名費）；第三天（2/3）活動於中午 12:00 結束，不提供午餐。',
  },
  {
    id: 'faq-accommodation',
    code: 'Q02',
    question: '營隊有提供住宿嗎？',
    answer: '本營隊不提供住宿，外縣市學員與教師請自行安排住宿與往返交通。',
  },
  {
    id: 'faq-location',
    code: 'Q03',
    question: '在哪裡集合？',
    answer:
      '主要活動地點位於國立成功大學光復校區管理學院（第三天 08:00–08:30 於光復校區校門口報到）。確切報到地點與教室編號將於錄取後隨行前通知一併公告。',
  },
  {
    id: 'faq-archive',
    code: 'Q04',
    question: '可以看看上一屆的活動嗎？',
    answer:
      '可以，歡迎前往站內「2026 營隊介紹」分頁，觀看課程介紹影片、上屆活動照片與 Instagram 活動紀錄。',
    internalLink: {
      label: '前往 2026 營隊介紹 →',
      path: '/archive-2026',
    },
  },
];

export interface CourseVideo {
  id: string;
  code: string;
  duration: string;
  title: string;
  description: string;
  youtubeId: string;
  watchUrl: string;
}

export const YOUTUBE_PLAYLIST_URL =
  'https://www.youtube.com/playlist?list=PL90rynokwTYTBICGS_4fUpyrceqVJVX_J';

export const COURSE_VIDEOS: CourseVideo[] = [
  {
    id: 'video-01',
    code: '影片 01',
    duration: '06:51',
    title: '將數據轉化為決策',
    description:
      '如果你是店長，手上有過去一週的銷售數字，明天該進多少貨？從這個問題出發，想想資料能告訴你什麼，還有哪些限制會影響最後的選擇。',
    youtubeId: 'WKZYWqSI3y0',
    watchUrl: 'https://www.youtube.com/watch?v=WKZYWqSI3y0',
  },
  {
    id: 'video-02',
    code: '影片 02',
    duration: '13:41',
    title: '供應鏈變遊戲',
    description:
      '從零售商到工廠，每個人看見的訂單都不一樣。看影片時，試著選一個角色：如果貨還在路上，新的訂單又來了，該要決定追加訂貨，還是再等一輪？',
    youtubeId: 'wZdtNhdMTUc',
    watchUrl: 'https://www.youtube.com/watch?v=wZdtNhdMTUc',
  },
  {
    id: 'video-03',
    code: '影片 03',
    duration: '16:01',
    title: '啤酒遊戲與長鞭效應',
    description:
      '顧客只多買幾瓶啤酒，工廠為什麼會接到大筆訂單？留意遊戲中各站的庫存、缺貨和到貨時間，看看需求的小變化如何沿著供應鏈逐步放大。',
    youtubeId: 'kEXz8L6sWnk',
    watchUrl: 'https://www.youtube.com/watch?v=kEXz8L6sWnk',
  },
];

export const FOOTER_INFO = {
  organizer: {
    name: '國立成功大學工業與資訊管理學系暨資訊管理研究所',
    url: OFFICIAL_LINKS.iim,
  },
  coOrganizers: [
    {
      name: '國立成功大學交通管理科學系',
      url: OFFICIAL_LINKS.tcm,
    },
    {
      name: '國立成功大學通識教育中心',
      url: OFFICIAL_LINKS.cge,
    },
  ],
  contact: {
    email: 'AIORcamp.ncku@gmail.com',
    emailHref: 'mailto:AIORcamp.ncku@gmail.com',
    instagramHandle: '@AIORcamp.ncku',
    instagramUrl: 'https://www.instagram.com/aiorcamp.ncku/',
    address: '70101 臺南市東區大學路 1 號（國立成功大學光復校區管理學院）',
  },
};
