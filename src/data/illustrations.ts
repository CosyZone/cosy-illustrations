import type { ImageMetadata } from "astro";
import assetInfo from "./asset-info.json";

export const SITE_NAME = "Cosy Illustrations";
export const ATTRIBUTION = "CofficLab, LumiIllustrations";
export const LICENSE_NAME = "CC BY 4.0";
export const LICENSE_URL = "https://creativecommons.org/licenses/by/4.0/";
export const REPO_URL = "https://github.com/lumi-softworks/LumiIllustrations";

export type CategoryId =
	| "learning"
	| "work"
	| "tech"
	| "life"
	| "states"
	| "background";

export interface Category {
	id: CategoryId;
	label: string;
	labelEn: string;
	description: string;
}

export const CATEGORIES: Category[] = [
	{
		id: "learning",
		label: "学习成长",
		labelEn: "Learning",
		description: "阅读、课堂、目标与成长场景",
	},
	{
		id: "work",
		label: "工作协作",
		labelEn: "Work",
		description: "会议、设计、运营与商务沟通",
	},
	{
		id: "tech",
		label: "科技产品",
		labelEn: "Technology",
		description: "编程、数据、AI 与云端产品",
	},
	{
		id: "life",
		label: "生活灵感",
		labelEn: "Life",
		description: "探索、热爱与值得庆祝的小事",
	},
	{
		id: "states",
		label: "界面状态",
		labelEn: "UI states",
		description: "空状态、错误、通知与反馈提示",
	},
	{
		id: "background",
		label: "网页背景",
		labelEn: "Backgrounds",
		description: "可直接用于首屏的 WebP 宽幅背景",
	},
];

export const CATEGORY_MAP = Object.fromEntries(
	CATEGORIES.map((category) => [category.id, category]),
) as Record<CategoryId, Category>;

interface RawMeta {
	title: string;
	titleEn: string;
	description: string;
	category: CategoryId;
	tags: string[];
}

const META: Record<string, RawMeta> = {
	// ---------- 网页背景 ----------
	"about-hero-background-v1.webp": {
		title: "关于页 · 暖阳书房",
		titleEn: "About hero",
		description: "暖色调书房与学习场景，适合关于页与品牌故事首屏。",
		category: "background",
		tags: ["背景", "书房", "暖色", "about", "hero"],
	},
	"accessibility-hero-background-v1.webp": {
		title: "无障碍 · 友好界面",
		titleEn: "Accessibility hero",
		description: "无障碍图标、放大镜与界面元素组成的浅蓝宽幅背景。",
		category: "background",
		tags: ["背景", "无障碍", "包容", "accessibility"],
	},
	"ai-usage-hero-background-v1.webp": {
		title: "AI 使用 · 智能协作",
		titleEn: "AI usage hero",
		description: "蓝色球体与数据节点构成的科技感背景，适合 AI 主题页面。",
		category: "background",
		tags: ["背景", "AI", "科技", "节点", "artificial intelligence"],
	},
	"cookie-preference-hero-background-v1.webp": {
		title: "Cookie 偏好 · 隐私选择",
		titleEn: "Cookie preference hero",
		description: "饼干、开关与数据卡片组成的隐私主题背景。",
		category: "background",
		tags: ["背景", "Cookie", "隐私", "设置"],
	},
	"course-pricing-hero-background-v1.webp": {
		title: "课程定价 · 成长投资",
		titleEn: "Course pricing hero",
		description: "书籍、购物袋和金币构成的课程定价背景。",
		category: "background",
		tags: ["背景", "课程", "定价", "教育", "pricing"],
	},
	"feedback-hero-background-v1.webp": {
		title: "反馈 · 听见声音",
		titleEn: "Feedback hero",
		description: "信封、对话框与文具组成的反馈页背景。",
		category: "background",
		tags: ["背景", "反馈", "邮件", "feedback"],
	},
	"founding-story-hero-background-v1.webp": {
		title: "品牌故事 · 一路走来",
		titleEn: "Founding story hero",
		description: "暖色书架与工作桌，适合品牌故事与团队介绍首屏。",
		category: "background",
		tags: ["背景", "故事", "品牌", "书架", "story"],
	},
	"home-knowledge-hero.webp": {
		title: "知识首页 · 山水书窗",
		titleEn: "Knowledge home hero",
		description: "山水、书本、地球仪与植物构成的宽幅首页主视觉。",
		category: "background",
		tags: ["背景", "首页", "知识", "山水", "植物", "knowledge"],
	},
	"privacy-hero-background-v1.webp": {
		title: "隐私政策 · 数据守护",
		titleEn: "Privacy hero",
		description: "锁、盾牌与数据卡片组成的隐私主题背景。",
		category: "background",
		tags: ["背景", "隐私", "安全", "数据", "privacy"],
	},
	"privacy-management-hero-background-v1.webp": {
		title: "隐私管理 · 清晰掌控",
		titleEn: "Privacy management hero",
		description: "数据面板、盾牌与勾选元素构成的隐私管理背景。",
		category: "background",
		tags: ["背景", "隐私", "管理", "合规"],
	},
	"service-availability-hero-background-v1.webp": {
		title: "服务状态 · 稳定在线",
		titleEn: "Service availability hero",
		description: "服务器、信号与仪表元素组成的服务状态背景。",
		category: "background",
		tags: ["背景", "服务", "可用性", "运维", "status"],
	},
	"terms-hero-background-v1.webp": {
		title: "服务条款 · 郑重约定",
		titleEn: "Terms hero",
		description: "书卷、天平与钢笔构成的条款主题背景。",
		category: "background",
		tags: ["背景", "条款", "法律", "天平", "terms"],
	},
	"values-hero-background-v1.webp": {
		title: "价值观 · 共同相信",
		titleEn: "Values hero",
		description: "暖色书桌、绿植与阳光构成的价值观背景。",
		category: "background",
		tags: ["背景", "价值观", "团队", "书桌", "values"],
	},

	// ---------- 学习成长 ----------
	"about-illustration-v2.png": {
		title: "一起学习（v2 初版）",
		titleEn: "Study together (v2)",
		description: "早期版本的三人学习场景，保留作为风格参考与版本对照。",
		category: "learning",
		tags: ["版本", "学习", "人物", "参考", "study"],
	},
	"about-illustration-v4.png": {
		title: "一起读书的伙伴",
		titleEn: "Reading together",
		description: "三位伙伴围坐讨论书本，适合关于页、课程与社群场景。",
		category: "learning",
		tags: ["人物", "阅读", "学习", "合作", "reading"],
	},
	"accessibility-illustration-v4.png": {
		title: "无障碍学习",
		titleEn: "Accessible learning",
		description: "使用轮椅的女性在书桌前使用电脑，适合无障碍与包容主题。",
		category: "learning",
		tags: ["人物", "无障碍", "轮椅", "学习", "accessibility"],
	},
	"accessibility-illustration.png": {
		title: "无障碍陪伴（初版）",
		titleEn: "Accessibility (v1)",
		description: "两人一起使用电脑的早期版本场景，适合包容与辅助主题参考。",
		category: "learning",
		tags: ["版本", "无障碍", "人物", "参考"],
	},
	"books-course-illustration.png": {
		title: "课程与书籍",
		titleEn: "Books and course",
		description: "叠放的精装书、学位帽与摊开的书，适合课程与教育主题。",
		category: "learning",
		tags: ["书籍", "课程", "学位帽", "物件", "books", "course"],
	},
	"calendar-clock-illustration.png": {
		title: "日程与时间",
		titleEn: "Calendar and clock",
		description: "日历与时钟组合，适合排课、计划与时间管理。",
		category: "learning",
		tags: ["日程", "日历", "时钟", "物件", "calendar"],
	},
	"certificate-illustration.png": {
		title: "证书与认证",
		titleEn: "Certificate",
		description: "手持证书与奖章的人物，适合结业、认证与成就展示。",
		category: "learning",
		tags: ["证书", "认证", "成就", "人物", "certificate"],
	},
	"document-search-illustration.png": {
		title: "文档检索",
		titleEn: "Document search",
		description: "叠放纸张与放大镜，适合资料查找、搜索与知识库。",
		category: "learning",
		tags: ["搜索", "文档", "放大镜", "物件", "document"],
	},
	"founding-story-illustration-v2.png": {
		title: "品牌故事（v2 初版）",
		titleEn: "Founding story (v2)",
		description: "早期版本的人物共读场景，保留作为风格参考与版本对照。",
		category: "learning",
		tags: ["版本", "故事", "阅读", "人物", "reference"],
	},
	"founding-story-illustration-v4.png": {
		title: "品牌故事 · 共读时光",
		titleEn: "Founding story",
		description: "窗边共读与学习的场景，适合品牌故事与文化页面。",
		category: "learning",
		tags: ["人物", "故事", "阅读", "团队", "story"],
	},
	"goal-setting-v4.png": {
		title: "目标与计划",
		titleEn: "Goal setting",
		description: "手捧计划本的女性，旗帜与星光点缀，适合目标设定与成长。",
		category: "learning",
		tags: ["人物", "目标", "计划", "成长", "goal"],
	},
	"idea-lightbulb-illustration.png": {
		title: "灵感灯泡",
		titleEn: "Idea lightbulb",
		description: "发光的灯泡与闪电符号，适合创意、灵感和提示。",
		category: "learning",
		tags: ["灵感", "灯泡", "创意", "物件", "idea"],
	},
	"notes-v4.png": {
		title: "笔记与记录",
		titleEn: "Notes",
		description: "摊开的线圈笔记本、钢笔与便签，适合学习笔记与记录。",
		category: "learning",
		tags: ["笔记", "文具", "记录", "物件", "notes"],
	},
	"onboarding-illustration.png": {
		title: "新手指引",
		titleEn: "Onboarding",
		description: "手持清单与旗帜的女性，适合新手上路与流程介绍。",
		category: "learning",
		tags: ["新手指引", "清单", "旗帜", "人物", "onboarding"],
	},
	"school-teacher-v4.png": {
		title: "课堂辅导",
		titleEn: "School teacher",
		description: "老师陪伴孩子读书，适合基础教育、课堂与亲子学习。",
		category: "learning",
		tags: ["人物", "老师", "孩子", "课堂", "teacher"],
	},
	"teacher-v4.png": {
		title: "一对一讲解",
		titleEn: "Teacher",
		description: "老师与学生一起看书讨论，适合辅导、教学与答疑。",
		category: "learning",
		tags: ["人物", "老师", "学生", "辅导", "tutor"],
	},
	"terms-illustration-v4.png": {
		title: "条款与约定",
		titleEn: "Terms",
		description: "阅读文件的女性与天平，适合条款、规则与合规主题。",
		category: "learning",
		tags: ["人物", "条款", "天平", "合规", "terms"],
	},
	"terms-illustration.png": {
		title: "条款文档（初版）",
		titleEn: "Terms (v1)",
		description: "早期版本的条款阅读场景，保留作为风格参考与版本对照。",
		category: "learning",
		tags: ["版本", "条款", "人物", "参考"],
	},
	"values-illustration-v3.png": {
		title: "价值观（v3）",
		titleEn: "Values (v3)",
		description: "早期版本的阅读与思考场景，保留作为设计参考。",
		category: "learning",
		tags: ["版本", "价值观", "人物", "参考"],
	},
	"values-illustration-v4.png": {
		title: "专注阅读",
		titleEn: "Values",
		description: "戴眼镜的女性在书桌前阅读，适合价值观、专注与成长主题。",
		category: "learning",
		tags: ["人物", "阅读", "专注", "价值观", "values"],
	},
	"welcome-v4.png": {
		title: "欢迎加入",
		titleEn: "Welcome",
		description: "微笑招手的女性与礼盒，适合欢迎页、注册成功与新手引导。",
		category: "learning",
		tags: ["人物", "欢迎", "礼盒", "新手指引", "welcome"],
	},

	// ---------- 工作协作 ----------
	"checkout-illustration.png": {
		title: "结算下单",
		titleEn: "Checkout",
		description: "女性手持卡片与购物篮，适合结算、购物与订单场景。",
		category: "work",
		tags: ["人物", "结算", "购物", "订单", "checkout"],
	},
	"construction-v4.png": {
		title: "精心建设",
		titleEn: "Under construction",
		description: "两位戴安全帽的伙伴研究建筑图纸，适合建设中与项目搭建。",
		category: "work",
		tags: ["人物", "建设", "安全帽", "项目", "construction"],
	},
	"designer-v4.png": {
		title: "设计师的草图",
		titleEn: "Designer",
		description: "设计师手持色板在桌前画草图，适合设计、创意与产品。",
		category: "work",
		tags: ["人物", "设计", "草图", "创意", "designer"],
	},
	"email-marketing-v4.png": {
		title: "邮件营销",
		titleEn: "Email marketing",
		description: "女性展示信封与增长图表，适合营销、增长与订阅。",
		category: "work",
		tags: ["人物", "邮件", "营销", "增长", "marketing"],
	},
	"email-v4.png": {
		title: "邮件沟通",
		titleEn: "Email",
		description: "信封与钢笔，适合邮件、通知与商务沟通。",
		category: "work",
		tags: ["邮件", "信封", "钢笔", "物件", "email"],
	},
	"gift-reward-illustration.png": {
		title: "礼盒与奖励",
		titleEn: "Gift reward",
		description: "蓝色礼盒与奖杯，适合奖励、活动与会员权益。",
		category: "work",
		tags: ["礼盒", "奖励", "奖杯", "物件", "reward"],
	},
	"mail-newsletter-illustration.png": {
		title: "邮件订阅",
		titleEn: "Newsletter",
		description: "信封与邮箱，适合订阅、通讯与邮件触达。",
		category: "work",
		tags: ["订阅", "信封", "邮箱", "物件", "newsletter"],
	},
	"map-location-illustration.png": {
		title: "地图与位置",
		titleEn: "Map location",
		description: "地图与定位标记，适合地址、门店与路线。",
		category: "work",
		tags: ["地图", "定位", "路线", "物件", "location"],
	},
	"meeting-v4.png": {
		title: "团队会议",
		titleEn: "Meeting",
		description: "两位伙伴围坐笔记本电脑讨论，适合会议、协作与沟通。",
		category: "work",
		tags: ["人物", "会议", "协作", "沟通", "meeting"],
	},
	"package-delivery-illustration.png": {
		title: "包裹配送",
		titleEn: "Delivery",
		description: "小货车与包裹，适合物流、订单与交付场景。",
		category: "work",
		tags: ["物流", "包裹", "货车", "物件", "delivery"],
	},
	"payment-wallet-illustration.png": {
		title: "钱包支付",
		titleEn: "Payment wallet",
		description: "钱包、银行卡与金币，适合支付、钱包与账单。",
		category: "work",
		tags: ["钱包", "支付", "金币", "物件", "payment"],
	},
	"pricing-illustration.png": {
		title: "价格方案",
		titleEn: "Pricing",
		description: "女性指向柱状价格牌，适合定价页、会员方案与套餐。",
		category: "work",
		tags: ["人物", "定价", "方案", "套餐", "pricing"],
	},
	"schedule-illustration.png": {
		title: "计划排期",
		titleEn: "Schedule",
		description: "站在日历前规划日程的人物，适合排期、时间管理与计划。",
		category: "work",
		tags: ["人物", "日程", "计划", "时间", "schedule"],
	},
	"settings-illustration.png": {
		title: "桌面与设置",
		titleEn: "Settings desk",
		description: "坐在书桌前操作电脑的女性，适合工作台与设置页面。",
		category: "work",
		tags: ["人物", "工作台", "设置", "桌面", "workspace"],
	},
	"sign-in-illustration.png": {
		title: "登录账号",
		titleEn: "Sign in",
		description: "坐在笔记本电脑前挥手的女性，适合登录与账户入口。",
		category: "work",
		tags: ["人物", "登录", "账户", "欢迎", "sign in"],
	},
	"support-illustration.png": {
		title: "客户支持",
		titleEn: "Support",
		description: "戴耳麦的女性客服，适合帮助中心、客服与咨询。",
		category: "work",
		tags: ["人物", "客服", "帮助", "耳麦", "support"],
	},

	// ---------- 科技产品 ----------
	"analytics-v4.png": {
		title: "数据分析",
		titleEn: "Analytics",
		description: "女性在笔记本前查看数据图表，适合分析、指标与报表。",
		category: "tech",
		tags: ["人物", "数据", "分析", "报表", "analytics"],
	},
	"augmented-reality-v4.png": {
		title: "增强现实",
		titleEn: "Augmented reality",
		description: "男性用笔在书上触发立体几何投影，适合 AR 与创新科技。",
		category: "tech",
		tags: ["人物", "AR", "几何", "科技", "augmented reality"],
	},
	"chatbot-v4.png": {
		title: "智能对话助手",
		titleEn: "Chatbot",
		description: "女性与可爱机器人对话，适合 AI 助手、客服与对话式产品。",
		category: "tech",
		tags: ["人物", "AI", "机器人", "对话", "chatbot"],
	},
	"cloud-server-illustration.png": {
		title: "云服务器",
		titleEn: "Cloud server",
		description: "云朵与服务器设备，适合云服务、托管与基础设施。",
		category: "tech",
		tags: ["云", "服务器", "云服务", "物件", "cloud"],
	},
	"cloud-storage-v4.png": {
		title: "云端文件",
		titleEn: "Cloud storage",
		description: "笔记本、云朵与文件夹，适合云存储与同步。",
		category: "tech",
		tags: ["云存储", "文件夹", "同步", "物件", "storage"],
	},
	"code-terminal-illustration.png": {
		title: "代码与终端",
		titleEn: "Code terminal",
		description: "显示代码的笔记本、手机与平板，适合开发与多端界面。",
		category: "tech",
		tags: ["代码", "终端", "设备", "物件", "code"],
	},
	"code-v4.png": {
		title: "专注编程",
		titleEn: "Code",
		description: "戴眼镜的男性对着笔记本编程，适合开发与技术主题。",
		category: "tech",
		tags: ["人物", "编程", "开发", "代码", "coding"],
	},
	"data-chart-illustration.png": {
		title: "数据图表",
		titleEn: "Data chart",
		description: "笔记本与上升图表卡片，适合报表、分析和增长。",
		category: "tech",
		tags: ["数据", "图表", "增长", "物件", "chart"],
	},
	"data-report-v4.png": {
		title: "数据报告",
		titleEn: "Data report",
		description: "打开的报表本、笔与尺子，适合数据分析与报告。",
		category: "tech",
		tags: ["数据", "报告", "文具", "物件", "report"],
	},
	"devices-responsive-illustration.png": {
		title: "多端响应式",
		titleEn: "Responsive devices",
		description: "平板、笔记本与手机组合，适合响应式设计与产品展示。",
		category: "tech",
		tags: ["多端", "响应式", "设备", "物件", "responsive"],
	},
	"file-upload-illustration.png": {
		title: "上传文件",
		titleEn: "File upload",
		description: "手持文件和云上传图标的女性，适合上传与资料提交。",
		category: "tech",
		tags: ["人物", "上传", "文件", "云端", "upload"],
	},
	"incident-log-illustration.png": {
		title: "事件记录",
		titleEn: "Incident log",
		description: "程序员在服务器与代码面板前工作，适合技术复盘和故障记录。",
		category: "tech",
		tags: ["人物", "程序员", "服务器", "复盘", "incident"],
	},
	"landing-page-v4.png": {
		title: "网页设计",
		titleEn: "Landing page",
		description: "女性在笔记本前制作网页版式，适合网页设计、建站与产品。",
		category: "tech",
		tags: ["人物", "网页", "设计", "建站", "landing page"],
	},
	"security-lock-illustration.png": {
		title: "安全锁",
		titleEn: "Security lock",
		description: "蓝色盾牌、挂锁与钥匙，适合安全、隐私与授权。",
		category: "tech",
		tags: ["安全", "盾牌", "锁", "物件", "security"],
	},
	"security-v4.png": {
		title: "守护安全",
		titleEn: "Security",
		description: "手持盾牌对勾的男性，适合账号安全与防护。",
		category: "tech",
		tags: ["人物", "安全", "防护", "盾牌", "shield"],
	},
	"settings-gears-illustration.png": {
		title: "设置齿轮",
		titleEn: "Settings gears",
		description: "两个齿轮与调节滑杆卡片，适合设置、配置与系统。",
		category: "tech",
		tags: ["设置", "齿轮", "配置", "物件", "gears"],
	},

	// ---------- 生活灵感 ----------
	"launch-v4.png": {
		title: "从书中起飞",
		titleEn: "Launch",
		description: "书本、火箭与红色按钮，适合新项目上线与创意启动。",
		category: "life",
		tags: ["火箭", "书本", "上线", "创意", "launch"],
	},
	"love-v4.png": {
		title: "把心意送给你",
		titleEn: "Love",
		description: "一起拿着爱心卡片的两个人，适合感谢、喜欢与节日。",
		category: "life",
		tags: ["人物", "爱心", "感谢", "节日", "love"],
	},
	"rocket-launch-illustration.png": {
		title: "点火升空",
		titleEn: "Rocket launch",
		description: "发射中的火箭，适合上线、发布与增长主题。",
		category: "life",
		tags: ["火箭", "发射", "增长", "物件", "rocket"],
	},
	"space-exploration-v4.png": {
		title: "探索星空",
		titleEn: "Space exploration",
		description: "望远镜、月亮与星球，适合探索、天文与好奇心。",
		category: "life",
		tags: ["望远镜", "星空", "探索", "物件", "space"],
	},
	"stars-v4.png": {
		title: "收集星光",
		titleEn: "Stars",
		description: "女孩捧着发光的星星，适合希望、成长与梦想。",
		category: "life",
		tags: ["人物", "星星", "梦想", "成长", "stars"],
	},
	"to-the-moon-v4.png": {
		title: "奔向月球",
		titleEn: "To the moon",
		description: "火箭、星球与月亮，适合目标、梦想与发射。",
		category: "life",
		tags: ["火箭", "月球", "梦想", "物件", "moon"],
	},

	// ---------- 界面状态 ----------
	"access-denied-illustration.png": {
		title: "禁止访问",
		titleEn: "Access denied",
		description: "女性站在门前准备开门，适合权限不足与登录拦截。",
		category: "states",
		tags: ["人物", "门", "权限", "拦截", "access denied"],
	},
	"empty-cart-illustration.png": {
		title: "空购物车",
		titleEn: "Empty cart",
		description: "空购物车与纸箱，适合购物车为空与电商空状态。",
		category: "states",
		tags: ["购物车", "空状态", "电商", "物件", "cart"],
	},
	"empty-folder-illustration.png": {
		title: "文件夹与纸张",
		titleEn: "Folder with papers",
		description: "米色文件夹与散落纸张，适合空文件夹与归档。",
		category: "states",
		tags: ["文件夹", "纸张", "空状态", "物件", "folder"],
	},
	"empty-folder-v4.png": {
		title: "蓝色文件夹与放大镜",
		titleEn: "Empty folder",
		description: "蓝色文件夹与放大镜，适合空目录与查找。",
		category: "states",
		tags: ["文件夹", "放大镜", "空状态", "物件"],
	},
	"empty-inbox-illustration.png": {
		title: "空收件箱",
		titleEn: "Empty inbox",
		description: "打开的木质收件盒与纸张，适合收件箱为空。",
		category: "states",
		tags: ["收件箱", "空状态", "木质", "物件", "inbox"],
	},
	"empty-state-illustration.png": {
		title: "抱着纸箱的人",
		titleEn: "Empty state",
		description: "搬运纸箱的女性，适合空状态、迁移与整理。",
		category: "states",
		tags: ["人物", "纸箱", "空状态", "整理", "empty"],
	},
	"loading-illustration.png": {
		title: "等待与思考",
		titleEn: "Loading",
		description: "沙漏旁托腮等待的女性，适合加载、等待与思考状态。",
		category: "states",
		tags: ["人物", "沙漏", "加载", "等待", "loading"],
	},
	"maintenance-illustration.png": {
		title: "维护进行时",
		titleEn: "Maintenance",
		description: "提着工具箱与路锥的女性，适合维护与升级提示。",
		category: "states",
		tags: ["人物", "维护", "工具箱", "升级", "maintenance"],
	},
	"match-not-found-v4.png": {
		title: "没有找到匹配",
		titleEn: "No match found",
		description: "拿着放大镜与拼图块的男性，适合搜索无结果与匹配失败。",
		category: "states",
		tags: ["人物", "放大镜", "拼图", "无结果", "match"],
	},
	"notification-bell-illustration.png": {
		title: "通知铃铛",
		titleEn: "Notification bell",
		description: "金色铃铛与便签，适合通知与消息提醒。",
		category: "states",
		tags: ["铃铛", "通知", "提醒", "物件", "bell"],
	},
	"notification-illustration.png": {
		title: "新消息提醒",
		titleEn: "Notification",
		description: "手持信件与铃铛的女性，适合通知、消息与提醒。",
		category: "states",
		tags: ["人物", "通知", "消息", "铃铛", "notification"],
	},
	"offline-illustration.png": {
		title: "离线时刻",
		titleEn: "Offline",
		description: "桌前安静看书的人物，适合离线、断网与暂停服务。",
		category: "states",
		tags: ["人物", "离线", "断网", "阅读", "offline"],
	},
	"page-not-found-v4.png": {
		title: "页面未找到",
		titleEn: "Page not found",
		description: "看着文件与电脑、若有所思的女性，适合 404 与缺失页面。",
		category: "states",
		tags: ["人物", "404", "缺失页面", "错误", "not found"],
	},
	"search-no-result-illustration.png": {
		title: "没有找到",
		titleEn: "No results",
		description: "坐在桌前查看笔记本电脑的女性，适合无搜索结果与空状态。",
		category: "states",
		tags: ["人物", "搜索", "无结果", "空状态", "no result"],
	},
	"searching-v4.png": {
		title: "仔细查找",
		titleEn: "Searching",
		description: "拿着放大镜查看信件的女性，适合搜索中与排查问题。",
		category: "states",
		tags: ["人物", "搜索", "放大镜", "排查", "search"],
	},
	"something-went-wrong-v4.png": {
		title: "出了点问题",
		titleEn: "Something went wrong",
		description: "桌前使用电脑、出现警示符号的女性，适合错误页与异常提示。",
		category: "states",
		tags: ["人物", "错误", "异常", "提示", "error"],
	},
	"success-illustration.png": {
		title: "完成确认",
		titleEn: "Success confirmation",
		description: "手持清单的男性，适合提交成功与完成确认。",
		category: "states",
		tags: ["人物", "成功", "清单", "确认", "success"],
	},
	"success-v4.png": {
		title: "搞定了",
		titleEn: "Success",
		description: "拿着勾选清单的女性，适合成功、完成与通过验证。",
		category: "states",
		tags: ["人物", "成功", "勾选", "验证", "done"],
	},
};

const FEATURED = [
	"launch-v4.png",
	"about-illustration-v4.png",
	"idea-lightbulb-illustration.png",
	"home-knowledge-hero.webp",
	"books-course-illustration.png",
	"meeting-v4.png",
	"chatbot-v4.png",
	"empty-cart-illustration.png",
	"love-v4.png",
	"space-exploration-v4.png",
	"designer-v4.png",
	"welcome-v4.png",
];

const imageModules = import.meta.glob(
	"../assets/illustrations/*.{png,webp}",
	{ eager: true, import: "default" },
) as Record<string, ImageMetadata>;

const urlModules = import.meta.glob(
	"../assets/illustrations/*.{png,webp}",
	{ eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const assetInfoMap = assetInfo as Record<
	string,
	{ width: number; height: number; bytes: number }
>;

const fileOf = (modulePath: string) => modulePath.split("/").pop() ?? "";

const imageByFile = new Map<string, ImageMetadata>();
for (const [modulePath, image] of Object.entries(imageModules)) {
	imageByFile.set(fileOf(modulePath), image);
}

const urlByFile = new Map<string, string>();
for (const [modulePath, url] of Object.entries(urlModules)) {
	urlByFile.set(fileOf(modulePath), url);
}

const PALETTES = ["sky", "peach", "mint", "butter", "lilac"] as const;
export type Palette = (typeof PALETTES)[number];

export interface Illustration {
	slug: string;
	file: string;
	title: string;
	titleEn: string;
	description: string;
	category: CategoryId;
	categoryLabel: string;
	tags: string[];
	format: "PNG" | "WebP";
	formatLabel: string;
	transparent: boolean;
	width: number;
	height: number;
	bytes: number;
	sizeLabel: string;
	image: ImageMetadata;
	originalUrl: string;
	pageUrl: string;
	attribution: string;
	palette: Palette | "cover";
	searchText: string;
}

const slugOf = (file: string) => file.replace(/\.(png|webp)$/i, "");

const makeIllustration = (
	file: string,
	meta: RawMeta,
	index: number,
): Illustration => {
	const info = assetInfoMap[file];
	const image = imageByFile.get(file);
	const originalUrl = urlByFile.get(file);
	if (!info || !image || !originalUrl) {
		throw new Error(`Missing asset data for ${file}`);
	}
	const format = file.endsWith(".webp") ? "WebP" : "PNG";
	const slug = slugOf(file);
	const categoryLabel = CATEGORY_MAP[meta.category].label;
	const formatLabel = format === "PNG" ? "PNG 透明" : "WebP 背景";
	const sizeLabel = formatFileSize(info.bytes);
	return {
		slug,
		file,
		title: meta.title,
		titleEn: meta.titleEn,
		description: meta.description,
		category: meta.category,
		categoryLabel,
		tags: meta.tags,
		format,
		formatLabel,
		transparent: format === "PNG",
		width: info.width,
		height: info.height,
		bytes: info.bytes,
		sizeLabel,
		image,
		originalUrl,
		pageUrl: `/illustrations/${slug}/`,
		attribution: ATTRIBUTION,
		palette:
			meta.category === "background" ? "cover" : PALETTES[index % PALETTES.length],
		searchText: [
			meta.title,
			meta.titleEn,
			meta.description,
			meta.category,
			categoryLabel,
			format,
			formatLabel,
			file,
			...meta.tags,
		]
			.join(" ")
			.toLowerCase(),
	};
};

const orderedFiles = (() => {
	const featuredFiles = FEATURED.filter((file) => file in META);
	const remainingFiles = Object.keys(META).filter(
		(file) => !featuredFiles.includes(file),
	);
	const buckets = CATEGORIES.map((category) =>
		remainingFiles.filter((file) => META[file].category === category.id),
	);
	const mixed: string[] = [];
	const maxLength = Math.max(...buckets.map((bucket) => bucket.length));
	for (let index = 0; index < maxLength; index += 1) {
		for (const bucket of buckets) {
			const file = bucket[index];
			if (file) mixed.push(file);
		}
	}
	return [...featuredFiles, ...mixed];
})();

export const illustrations: Illustration[] = orderedFiles.map((file, index) =>
	makeIllustration(file, META[file], index),
);

export const illustrationBySlug = new Map(
	illustrations.map((illustration) => [illustration.slug, illustration]),
);

const allAssets = Object.keys(assetInfoMap).sort();
const missingMeta = allAssets.filter((file) => !(file in META));
const unknownMeta = Object.keys(META).filter(
	(file) => !(file in assetInfoMap),
);
if (missingMeta.length > 0 || unknownMeta.length > 0) {
	throw new Error(
		`Illustration metadata mismatch. Missing: [${missingMeta.join(", ")}], unknown: [${unknownMeta.join(", ")}]`,
	);
}

export const libraryStats = {
	total: illustrations.length,
	png: illustrations.filter((item) => item.format === "PNG").length,
	webp: illustrations.filter((item) => item.format === "WebP").length,
	categories: CATEGORIES.length,
};

export const categoryCounts = Object.fromEntries(
	CATEGORIES.map((category) => [
		category.id,
		illustrations.filter((item) => item.category === category.id).length,
	]),
) as Record<CategoryId, number>;

export const featuredIllustrations = FEATURED.map((file) =>
	illustrations.find((item) => item.file === file),
).filter((item): item is Illustration => Boolean(item));

export function getAttributionText(item: Illustration): string {
	return `“${item.title}” by ${item.attribution}, licensed under ${LICENSE_NAME}. ${LICENSE_URL}`;
}

export function formatFileSize(bytes: number): string {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
	return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
