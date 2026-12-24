import type { ImageMetadata } from "astro";
import assetInfo from "./asset-info.json";

export const SITE_NAME = "Cosy Illustrations";
export const ATTRIBUTION = "CofficLab, Cosy Illustrations";
export const LICENSE_NAME = "CC BY 4.0";
export const LICENSE_URL = "https://creativecommons.org/licenses/by/4.0/";
export const REPO_URL = "https://github.com/CosyZone/cosy-illustrations";

export type CategoryId =
	| "learning"
	| "exams"
	| "reading"
	| "brand"
	| "account"
	| "work"
	| "design"
	| "commerce"
	| "development"
	| "data-ai"
	| "cloud"
	| "devices"
	| "security"
	| "media"
	| "life"
	| "explore"
	| "regions"
	| "states"
	| "feedback"
	| "milestones"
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
		description: "课堂、笔记、目标与成长场景",
	},
	{
		id: "exams",
		label: "考试备考",
		labelEn: "Exams",
		description: "高考、考研、公考、四六级与试卷资料",
	},
	{
		id: "reading",
		label: "阅读与文献",
		labelEn: "Reading",
		description: "书籍阅读、资料检索与教材",
	},
	{
		id: "brand",
		label: "品牌与条款",
		labelEn: "Brand & legal",
		description: "关于、品牌故事、价值观与条款",
	},
	{
		id: "account",
		label: "账号与设置",
		labelEn: "Account & settings",
		description: "登录注册、新手指引与偏好设置",
	},
	{
		id: "work",
		label: "工作协作",
		labelEn: "Work",
		description: "会议、排期、邮件、客服与项目看板",
	},
	{
		id: "design",
		label: "设计创作",
		labelEn: "Design",
		description: "草图、界面设计、色卡与手工装订",
	},
	{
		id: "commerce",
		label: "商务电商",
		labelEn: "Commerce",
		description: "结算、支付、定价、营销与物流",
	},
	{
		id: "development",
		label: "编程开发",
		labelEn: "Development",
		description: "代码、终端、构建与调试",
	},
	{
		id: "data-ai",
		label: "数据与 AI",
		labelEn: "Data & AI",
		description: "数据分析、图表、对话助手与数据库",
	},
	{
		id: "cloud",
		label: "云端与网络",
		labelEn: "Cloud & network",
		description: "云服务器、存储上传与网络防护",
	},
	{
		id: "devices",
		label: "设备与硬件",
		labelEn: "Devices",
		description: "多端设备、硬盘与智能硬件",
	},
	{
		id: "security",
		label: "安全与隐私",
		labelEn: "Security",
		description: "安全锁、密钥、权限与隐私保护",
	},
	{
		id: "media",
		label: "影音与游戏",
		labelEn: "Media & games",
		description: "音乐、播客、视频与桌游",
	},
	{
		id: "life",
		label: "生活日常",
		labelEn: "Everyday life",
		description: "休息、咖啡、茶歇与日常小物",
	},
	{
		id: "explore",
		label: "探索与梦想",
		labelEn: "Explore",
		description: "火箭、太空、星辰与地图探索",
	},
	{
		id: "regions",
		label: "地域与省份",
		labelEn: "Regions & provinces",
		description: "中国省级行政区的地标与风物",
	},
	{
		id: "states",
		label: "空状态与错误",
		labelEn: "UI states",
		description: "空状态、错误、离线与加载提示",
	},
	{
		id: "feedback",
		label: "成功与反馈",
		labelEn: "Feedback",
		description: "成功确认、通知提醒与感谢反馈",
	},
	{
		id: "milestones",
		label: "成就与礼赠",
		labelEn: "Milestones",
		description: "证书、奖杯、毕业与礼赠",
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

export type StyleId = "warm-painterly" | "clean-flat" | "line-wash" | "toon-3d";

export interface Style {
	id: StyleId;
	name: string;
	nameEn: string;
	description: string;
	order: number;
}

export const STYLES: Style[] = [
	{
		id: "warm-painterly",
		name: "暖光厚涂",
		nameEn: "Warm Painterly",
		description: "柔和塑形的笔触与暖调配色，人物场景饱满自然",
		order: 0,
	},
	{
		id: "clean-flat",
		name: "清透扁平",
		nameEn: "Clean Flat",
		description: "纯色块与简化造型，轻盈留白，适合界面与空状态",
		order: 1,
	},
	{
		id: "line-wash",
		name: "轻线淡彩",
		nameEn: "Line & Wash",
		description: "深蓝灰细描边与薄水彩晕染，清爽留白，适合产品页与空状态",
		order: 2,
	},
	{
		id: "toon-3d",
		name: "萌趣立体",
		nameEn: "Toon 3D",
		description: "皮克斯感 3D 动画质感，圆润造型、通透大眼与柔和光影",
		order: 3,
	},
];

export const DEFAULT_STYLE_ID: StyleId = "warm-painterly";

export const STYLE_MAP = Object.fromEntries(
	STYLES.map((style) => [style.id, style]),
) as Record<StyleId, Style>;

interface RawMeta {
	title: string;
	titleEn: string;
	description: string;
	category: CategoryId;
	tags: string[];
}

const META: Record<string, RawMeta> = {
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

	"about-illustration-v2.png": {
		title: "一起学习（v2 初版）",
		titleEn: "Study together (v2)",
		description: "早期版本的三人学习场景，保留作为风格参考与版本对照。",
		category: "brand",
		tags: ["版本", "学习", "人物", "参考", "study"],
	},
	"about-illustration-v4.png": {
		title: "一起读书的伙伴",
		titleEn: "Reading together",
		description: "三位伙伴围坐讨论书本，适合关于页、课程与社群场景。",
		category: "brand",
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
		category: "reading",
		tags: ["书籍", "课程", "学位帽", "物件", "books", "course"],
	},
	"calendar-clock-illustration.png": {
		title: "日程与时间",
		titleEn: "Calendar and clock",
		description: "日历与时钟组合，适合排课、计划与时间管理。",
		category: "work",
		tags: ["日程", "日历", "时钟", "物件", "calendar"],
	},
	"certificate-illustration.png": {
		title: "证书与认证",
		titleEn: "Certificate",
		description: "手持证书与奖章的人物，适合结业、认证与成就展示。",
		category: "milestones",
		tags: ["证书", "认证", "成就", "人物", "certificate"],
	},
	"document-search-illustration.png": {
		title: "文档检索",
		titleEn: "Document search",
		description: "叠放纸张与放大镜，适合资料查找、搜索与知识库。",
		category: "reading",
		tags: ["搜索", "文档", "放大镜", "物件", "document"],
	},
	"founding-story-illustration-v2.png": {
		title: "品牌故事（v2 初版）",
		titleEn: "Founding story (v2)",
		description: "早期版本的人物共读场景，保留作为风格参考与版本对照。",
		category: "brand",
		tags: ["版本", "故事", "阅读", "人物", "reference"],
	},
	"founding-story-illustration-v4.png": {
		title: "品牌故事 · 共读时光",
		titleEn: "Founding story",
		description: "窗边共读与学习的场景，适合品牌故事与文化页面。",
		category: "brand",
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
		category: "account",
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
		category: "brand",
		tags: ["人物", "条款", "天平", "合规", "terms"],
	},
	"terms-illustration.png": {
		title: "条款文档（初版）",
		titleEn: "Terms (v1)",
		description: "早期版本的条款阅读场景，保留作为风格参考与版本对照。",
		category: "brand",
		tags: ["版本", "条款", "人物", "参考"],
	},
	"values-illustration-v3.png": {
		title: "价值观（v3）",
		titleEn: "Values (v3)",
		description: "早期版本的阅读与思考场景，保留作为设计参考。",
		category: "brand",
		tags: ["版本", "价值观", "人物", "参考"],
	},
	"values-illustration-v4.png": {
		title: "专注阅读",
		titleEn: "Values",
		description: "戴眼镜的女性在书桌前阅读，适合价值观、专注与成长主题。",
		category: "brand",
		tags: ["人物", "阅读", "专注", "价值观", "values"],
	},
	"welcome-v4.png": {
		title: "欢迎加入",
		titleEn: "Welcome",
		description: "微笑招手的女性与礼盒，适合欢迎页、注册成功与新手引导。",
		category: "account",
		tags: ["人物", "欢迎", "礼盒", "新手指引", "welcome"],
	},
	"auth-signin-study-v1.webp": {
		title: "登录页 · 书桌学习",
		titleEn: "Sign in study desk",
		description: "马克杯、精装书、摊开的笔记本与钥匙，适合登录页与学习平台入口。",
		category: "account",
		tags: ["登录", "书桌", "钥匙", "学习", "sign in"],
	},
	"auth-signup-start-v1.webp": {
		title: "注册页 · 新的开始",
		titleEn: "Sign up start",
		description: "纸飞机、叠放的书本与彩色便签，适合注册页与新手启程场景。",
		category: "account",
		tags: ["注册", "纸飞机", "书本", "开始", "sign up"],
	},
	"course-study-kit-v1.webp": {
		title: "课程学习 · 书本笔记",
		titleEn: "Course study kit",
		description: "叠放的教材、打开的学习笔记与铅笔，适合课程目录与学习计划。",
		category: "learning",
		tags: ["课程", "笔记", "教材", "学习", "course"],
	},
	"experiment-discovery-kit-v1.webp": {
		title: "实验探索 · 几何化学",
		titleEn: "Experiment discovery",
		description: "几何书本、圆规、烧杯与分子模型，适合实验课程与科学探索。",
		category: "learning",
		tags: ["实验", "几何", "化学", "探索", "experiment"],
	},
	"interview-prep-kit-v1.webp": {
		title: "面试备考",
		titleEn: "Interview prep kit",
		description: "公文包、耳机、简历与便签卡片，适合面试准备与求职专题。",
		category: "work",
		tags: ["面试", "求职", "公文包", "备考", "interview"],
	},
	"textbook-library-kit-v1.webp": {
		title: "教材库 · 资料检索",
		titleEn: "Textbook library",
		description: "整齐叠放的教材、放大镜与图表资料，适合教材库与学习资源入口。",
		category: "reading",
		tags: ["教材", "图书馆", "放大镜", "检索", "textbook"],
	},
	"cet-hero-study-v1.webp": {
		title: "四六级 · 备考书桌",
		titleEn: "CET exam prep",
		description: "叠放的书本、耳机、答题卡与文具，适合四六级首页与备考专题。",
		category: "exams",
		tags: ["四六级", "CET", "耳机", "备考", "exam"],
	},
	"cet-paper-cet4-v1.webp": {
		title: "英语四级 · 试卷套装",
		titleEn: "CET-4 paper kit",
		description: "四级教材、耳机与答题卡组合，适合英语四级真题与考试入口。",
		category: "exams",
		tags: ["四级", "CET-4", "试卷", "听力", "english"],
	},
	"cet-paper-cet6-v1.webp": {
		title: "英语六级 · 试卷套装",
		titleEn: "CET-6 paper kit",
		description: "六级真题书、耳机与答题卡组合，适合英语六级真题与备考页面。",
		category: "exams",
		tags: ["六级", "CET-6", "试卷", "听力", "english"],
	},
	"cet-paper-kit-v1.webp": {
		title: "四六级 · 备考文具",
		titleEn: "CET prep kit",
		description: "教材、耳机、答题卡与各色文具，适合四六级备考资料与练习页。",
		category: "exams",
		tags: ["四六级", "文具", "答题卡", "备考", "CET"],
	},
	"exams-hero-papers-v1.webp": {
		title: "考试中心 · 试卷资料",
		titleEn: "Exams papers",
		description: "试卷收纳架、笔记本与复习资料，适合考试中心与真题总览页面。",
		category: "exams",
		tags: ["考试", "试卷", "资料", "真题", "exams"],
	},
	"exams-paper-archive-v1.webp": {
		title: "试卷归档",
		titleEn: "Exam paper archive",
		description: "装满试卷与便签的收纳架，适合历年真题归档与资料整理入口。",
		category: "exams",
		tags: ["试卷", "归档", "收纳", "真题", "archive"],
	},
	"gaokao-hero-study-v1.webp": {
		title: "高考 · 备考书桌",
		titleEn: "Gaokao study desk",
		description: "教材、闹钟、计算器与答题卡，适合高考首页与备考计划场景。",
		category: "exams",
		tags: ["高考", "备考", "闹钟", "答题卡", "gaokao"],
	},
	"gaokao-paper-jiangsu-v1.webp": {
		title: "江苏高考 · 窗边书桌",
		titleEn: "Jiangsu Gaokao desk",
		description: "江南窗景、绿植与书本文具，适合江苏卷真题与地方考试专题。",
		category: "exams",
		tags: ["高考", "江苏卷", "窗景", "书桌", "jiangsu"],
	},
	"gaokao-paper-kit-v1.webp": {
		title: "高考 · 试卷文具",
		titleEn: "Gaokao paper kit",
		description: "教材、文件夹、笔筒与批改后的答题卡，适合高考真题与练习页。",
		category: "exams",
		tags: ["高考", "试卷", "文具", "答题卡", "gaokao"],
	},
	"gaokao-paper-national-v1.webp": {
		title: "全国高考 · 试卷与天平",
		titleEn: "National Gaokao papers",
		description: "教材、天平、答题卡与印章，适合全国卷真题与考试公平主题。",
		category: "exams",
		tags: ["高考", "全国卷", "天平", "试卷", "national"],
	},
	"gaokao-paper-shandong-v1.webp": {
		title: "山东高考 · 山海书卷",
		titleEn: "Shandong Gaokao scroll",
		description: "书卷、毛笔与山海日出造型，适合山东卷真题与地方考试专题。",
		category: "exams",
		tags: ["高考", "山东卷", "卷轴", "山海", "shandong"],
	},
	"gongkao-hero-study-v1.webp": {
		title: "公考 · 备考书桌",
		titleEn: "Civil service exam desk",
		description: "教材、摊开的笔记、眼镜与印章，适合公务员考试首页与备考场景。",
		category: "exams",
		tags: ["公考", "公务员", "备考", "书桌", "civil service"],
	},
	"gongkao-paper-kit-v1.webp": {
		title: "公考 · 申论试卷套装",
		titleEn: "Civil service paper kit",
		description: "系着红丝带的教材、方格答题卡与印章，适合申论真题与写作练习。",
		category: "exams",
		tags: ["公考", "申论", "答题卡", "印章", "shenlun"],
	},
	"gongkao-paper-xingce-guokao-v1.webp": {
		title: "国考行测 · 试卷套装",
		titleEn: "National civil service exam kit",
		description: "教材、闹钟、答题卡与印章，适合国考行测真题与限时训练。",
		category: "exams",
		tags: ["公考", "国考", "行测", "闹钟", "xingce"],
	},
	"kaoyan-hero-study-v1.webp": {
		title: "考研 · 备考书桌",
		titleEn: "Kaoyan study desk",
		description: "叠放的教材、摊开的笔记与沙漏，适合考研首页与备考规划。",
		category: "exams",
		tags: ["考研", "备考", "沙漏", "书桌", "kaoyan"],
	},
	"kaoyan-entry-papers-v1.webp": {
		title: "考研真题 · 试卷资料",
		titleEn: "Kaoyan papers",
		description: "叠放的教材与铅笔，适合考研历年真题入口与资料下载页面。",
		category: "exams",
		tags: ["考研", "真题", "试卷", "教材", "papers"],
	},
	"kaoyan-entry-practice-v1.webp": {
		title: "考研刷题 · 答题练习",
		titleEn: "Kaoyan practice",
		description: "答题卡、红勾、闹钟与文具，适合考研刷题练习与模拟测试入口。",
		category: "exams",
		tags: ["考研", "刷题", "答题卡", "闹钟", "practice"],
	},
	"kaoyan-entry-syllabus-v1.webp": {
		title: "考研大纲 · 要点检索",
		titleEn: "Kaoyan syllabus",
		description: "夹板、放大镜与翻开的教材，适合考研大纲与考试要点入口。",
		category: "exams",
		tags: ["考研", "大纲", "放大镜", "教材", "syllabus"],
	},
	"kaoyan-card-computer-408-v1.webp": {
		title: "考研 408 · 计算机",
		titleEn: "Computer Science 408",
		description: "笔记本电脑、马克杯与便签，适合计算机 408 备考卡片与科目入口。",
		category: "exams",
		tags: ["考研", "计算机", "408", "笔记本", "coding"],
	},
	"kaoyan-card-economics-396-v1.webp": {
		title: "考研 396 · 经济类",
		titleEn: "Economics 396",
		description: "计算器、饼图与金币，适合经济类联考 396 备考卡片与科目入口。",
		category: "exams",
		tags: ["考研", "经济", "396", "计算器", "economics"],
	},
	"kaoyan-card-education-311-v1.webp": {
		title: "考研 311 · 教育学",
		titleEn: "Education 311",
		description: "苹果、书本、小黑板与铃铛，适合教育学 311 备考卡片与科目入口。",
		category: "exams",
		tags: ["考研", "教育学", "311", "黑板", "education"],
	},
	"kaoyan-card-education-333-v1.webp": {
		title: "考研 333 · 教育综合",
		titleEn: "Education 333",
		description: "打开的教材、灯泡、学位帽与证书，适合教育综合 333 备考卡片。",
		category: "exams",
		tags: ["考研", "教育综合", "333", "学位帽", "education"],
	},
	"kaoyan-card-english-exam-1-v1.webp": {
		title: "考研英语一",
		titleEn: "English Exam 1",
		description: "摊开的书本、眼镜与文具，适合考研英语一备考卡片与科目入口。",
		category: "exams",
		tags: ["考研", "英语一", "书本", "眼镜", "english"],
	},
	"kaoyan-card-english-exam-2-v1.webp": {
		title: "考研英语二",
		titleEn: "English Exam 2",
		description: "笔记本、耳机与纸飞机，适合考研英语二备考卡片与科目入口。",
		category: "exams",
		tags: ["考研", "英语二", "耳机", "纸飞机", "english"],
	},
	"kaoyan-card-higher-mathematics-v1.webp": {
		title: "考研数学一",
		titleEn: "Mathematics 1",
		description: "函数图像笔记、铅笔与直尺，适合考研数学一备考卡片与科目入口。",
		category: "exams",
		tags: ["考研", "数学一", "函数", "直尺", "mathematics"],
	},
	"kaoyan-card-higher-mathematics-2-v1.webp": {
		title: "考研数学二",
		titleEn: "Mathematics 2",
		description: "函数笔记、量角器与三角尺，适合考研数学二备考卡片与科目入口。",
		category: "exams",
		tags: ["考研", "数学二", "量角器", "三角尺", "mathematics"],
	},
	"kaoyan-card-higher-mathematics-3-v1.webp": {
		title: "考研数学三",
		titleEn: "Mathematics 3",
		description: "图表笔记、计算器与直尺，适合考研数学三备考卡片与科目入口。",
		category: "exams",
		tags: ["考研", "数学三", "计算器", "图表", "mathematics"],
	},
	"kaoyan-card-history-313-v1.webp": {
		title: "考研 313 · 历史学",
		titleEn: "History 313",
		description: "卷轴、沙漏、史书与印章，适合历史学 313 备考卡片与科目入口。",
		category: "exams",
		tags: ["考研", "历史学", "313", "卷轴", "history"],
	},
	"kaoyan-card-management-199-v1.webp": {
		title: "考研 199 · 管理类联考",
		titleEn: "Management 199",
		description: "公文包、绿植、棋子与财务报表，适合管理类联考 199 备考卡片。",
		category: "exams",
		tags: ["考研", "管理类", "199", "公文包", "management"],
	},
	"kaoyan-card-politics-exam-v1.webp": {
		title: "考研 · 思想政治",
		titleEn: "Politics exam",
		description: "书籍、红绸卷轴、银杏叶与印章，适合考研政治备考卡片与科目入口。",
		category: "exams",
		tags: ["考研", "政治", "卷轴", "印章", "politics"],
	},
	"kaoyan-card-psychology-312-v1.webp": {
		title: "考研 312 · 心理学",
		titleEn: "Psychology 312",
		description: "大脑头像、爱心、放大镜与拼图，适合心理学 312 备考卡片。",
		category: "exams",
		tags: ["考研", "心理学", "312", "大脑", "psychology"],
	},
	"kuzee-notes-v1.png": {
		title: "伏案写笔记",
		titleEn: "Taking notes",
		description: "女生在木桌前用钢笔写笔记，旁边放着书本、便签卡片与木盒，适合学习与知识整理场景。",
		category: "learning",
		tags: ["人物", "笔记", "学习", "书写", "kuzee", "notes"],
	},

	"checkout-illustration.png": {
		title: "结算下单",
		titleEn: "Checkout",
		description: "女性手持卡片与购物篮，适合结算、购物与订单场景。",
		category: "commerce",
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
		category: "design",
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
		category: "milestones",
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
		category: "explore",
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
		category: "commerce",
		tags: ["物流", "包裹", "货车", "物件", "delivery"],
	},
	"payment-wallet-illustration.png": {
		title: "钱包支付",
		titleEn: "Payment wallet",
		description: "钱包、银行卡与金币，适合支付、钱包与账单。",
		category: "commerce",
		tags: ["钱包", "支付", "金币", "物件", "payment"],
	},
	"pricing-illustration.png": {
		title: "价格方案",
		titleEn: "Pricing",
		description: "女性指向柱状价格牌，适合定价页、会员方案与套餐。",
		category: "commerce",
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
		category: "account",
		tags: ["人物", "工作台", "设置", "桌面", "workspace"],
	},
	"sign-in-illustration.png": {
		title: "登录账号",
		titleEn: "Sign in",
		description: "坐在笔记本电脑前挥手的女性，适合登录与账户入口。",
		category: "account",
		tags: ["人物", "登录", "账户", "欢迎", "sign in"],
	},
	"support-illustration.png": {
		title: "客户支持",
		titleEn: "Support",
		description: "戴耳麦的女性客服，适合帮助中心、客服与咨询。",
		category: "work",
		tags: ["人物", "客服", "帮助", "耳麦", "support"],
	},
	"gitok-project-board-v1.png": {
		title: "项目看板与分支",
		titleEn: "Project board and branches",
		description: "木框看板上贴着任务卡片与分支连线，搭配搪瓷杯、卷起的蓝图与小旗，适合项目与版本管理主题。",
		category: "work",
		tags: ["物件", "看板", "项目", "分支", "gitok", "project"],
	},
	"bookletmaker-booklet-v1.png": {
		title: "小册子装订",
		titleEn: "Booklet making",
		description: "彩色封面小册子、布面笔记本、折叠纸叠、装订夹与折纸刀，适合印刷装订与手作主题。",
		category: "design",
		tags: ["物件", "装订", "小册子", "纸张", "bookletmaker", "binding"],
	},

	"analytics-v4.png": {
		title: "数据分析",
		titleEn: "Analytics",
		description: "女性在笔记本前查看数据图表，适合分析、指标与报表。",
		category: "data-ai",
		tags: ["人物", "数据", "分析", "报表", "analytics"],
	},
	"augmented-reality-v4.png": {
		title: "增强现实",
		titleEn: "Augmented reality",
		description: "男性用笔在书上触发立体几何投影，适合 AR 与创新科技。",
		category: "devices",
		tags: ["人物", "AR", "几何", "科技", "augmented reality"],
	},
	"chatbot-v4.png": {
		title: "智能对话助手",
		titleEn: "Chatbot",
		description: "女性与可爱机器人对话，适合 AI 助手、客服与对话式产品。",
		category: "data-ai",
		tags: ["人物", "AI", "机器人", "对话", "chatbot"],
	},
	"cloud-server-illustration.png": {
		title: "云服务器",
		titleEn: "Cloud server",
		description: "云朵与服务器设备，适合云服务、托管与基础设施。",
		category: "cloud",
		tags: ["云", "服务器", "云服务", "物件", "cloud"],
	},
	"cloud-storage-v4.png": {
		title: "云端文件",
		titleEn: "Cloud storage",
		description: "笔记本、云朵与文件夹，适合云存储与同步。",
		category: "cloud",
		tags: ["云存储", "文件夹", "同步", "物件", "storage"],
	},
	"code-terminal-illustration.png": {
		title: "代码与终端",
		titleEn: "Code terminal",
		description: "显示代码的笔记本、手机与平板，适合开发与多端界面。",
		category: "development",
		tags: ["代码", "终端", "设备", "物件", "code"],
	},
	"code-v4.png": {
		title: "专注编程",
		titleEn: "Code",
		description: "戴眼镜的男性对着笔记本编程，适合开发与技术主题。",
		category: "development",
		tags: ["人物", "编程", "开发", "代码", "coding"],
	},
	"data-chart-illustration.png": {
		title: "数据图表",
		titleEn: "Data chart",
		description: "笔记本与上升图表卡片，适合报表、分析和增长。",
		category: "data-ai",
		tags: ["数据", "图表", "增长", "物件", "chart"],
	},
	"data-report-v4.png": {
		title: "数据报告",
		titleEn: "Data report",
		description: "打开的报表本、笔与尺子，适合数据分析与报告。",
		category: "data-ai",
		tags: ["数据", "报告", "文具", "物件", "report"],
	},
	"devices-responsive-illustration.png": {
		title: "多端响应式",
		titleEn: "Responsive devices",
		description: "平板、笔记本与手机组合，适合响应式设计与产品展示。",
		category: "devices",
		tags: ["多端", "响应式", "设备", "物件", "responsive"],
	},
	"file-upload-illustration.png": {
		title: "上传文件",
		titleEn: "File upload",
		description: "手持文件和云上传图标的女性，适合上传与资料提交。",
		category: "cloud",
		tags: ["人物", "上传", "文件", "云端", "upload"],
	},
	"incident-log-illustration.png": {
		title: "事件记录",
		titleEn: "Incident log",
		description: "程序员在服务器与代码面板前工作，适合技术复盘和故障记录。",
		category: "development",
		tags: ["人物", "程序员", "服务器", "复盘", "incident"],
	},
	"landing-page-v4.png": {
		title: "网页设计",
		titleEn: "Landing page",
		description: "女性在笔记本前制作网页版式，适合网页设计、建站与产品。",
		category: "design",
		tags: ["人物", "网页", "设计", "建站", "landing page"],
	},
	"security-lock-illustration.png": {
		title: "安全锁",
		titleEn: "Security lock",
		description: "蓝色盾牌、挂锁与钥匙，适合安全、隐私与授权。",
		category: "security",
		tags: ["安全", "盾牌", "锁", "物件", "security"],
	},
	"security-v4.png": {
		title: "守护安全",
		titleEn: "Security",
		description: "手持盾牌对勾的男性，适合账号安全与防护。",
		category: "security",
		tags: ["人物", "安全", "防护", "盾牌", "shield"],
	},
	"settings-gears-illustration.png": {
		title: "设置齿轮",
		titleEn: "Settings gears",
		description: "两个齿轮与调节滑杆卡片，适合设置、配置与系统。",
		category: "account",
		tags: ["设置", "齿轮", "配置", "物件", "gears"],
	},
	"build-workbench-kit-v1.webp": {
		title: "构建工作台",
		titleEn: "Build workbench",
		description: "显示代码的笔记本、工程蓝图、齿轮与工具箱，适合开发构建与技术教程。",
		category: "development",
		tags: ["构建", "代码", "工具箱", "工程", "build"],
	},
	"content-guard-lock-kit-v1.webp": {
		title: "内容保护 · 安全锁",
		titleEn: "Content guard lock",
		description: "带挂锁与封蜡的蓝色精装书，适合内容保护、权限限制与防复制提示。",
		category: "security",
		tags: ["内容保护", "挂锁", "封蜡", "权限", "content guard"],
	},
	"lumi-assistant-v1.png": {
		title: "桌面 AI 助手",
		titleEn: "Desktop AI assistant",
		description: "戴眼镜的女生坐在木桌前使用笔记本，身旁悬浮着可爱的助手机器人与应用图标，适合 AI 助手与效率工具。",
		category: "data-ai",
		tags: ["人物", "AI", "助手", "桌面", "lumi", "assistant"],
	},
	"lode-database-v1.png": {
		title: "数据库与检索",
		titleEn: "Database and search",
		description: "蓝色数据库、卡片抽屉、深色查询面板、木质看板与放大镜，适合数据库、检索与归档主题。",
		category: "data-ai",
		tags: ["物件", "数据库", "查询", "放大镜", "lode", "database"],
	},
	"diskdeck-drive-v1.png": {
		title: "硬盘托盘与速度表盘",
		titleEn: "Drive tray and speed gauge",
		description: "滑盖硬盘盒露出盘片与木块，配黄铜表盘和波形卡片，适合存储、传输与测速主题。",
		category: "devices",
		tags: ["物件", "硬盘", "存储", "测速", "diskdeck", "storage"],
	},
	"netpause-shield-v1.png": {
		title: "网络暂停防护",
		titleEn: "Network pause shield",
		description: "带暂停符号的深蓝盾牌、地球仪、应用卡片与开关由青色节点线相连，适合网络安全与专注工具。",
		category: "cloud",
		tags: ["物件", "网络", "盾牌", "暂停", "netpause", "security"],
	},
	"cosy-ui-components-v1.png": {
		title: "触感 UI 组件",
		titleEn: "Tactile UI components",
		description: "深蓝与黄铜质感的开关、滑块、按钮、旋钮、色卡与卡片组件，适合界面设计与组件库主题。",
		category: "design",
		tags: ["物件", "UI", "组件", "开关", "cosy ui", "components"],
	},

	"launch-v4.png": {
		title: "从书中起飞",
		titleEn: "Launch",
		description: "书本、火箭与红色按钮，适合新项目上线与创意启动。",
		category: "explore",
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
		category: "explore",
		tags: ["火箭", "发射", "增长", "物件", "rocket"],
	},
	"space-exploration-v4.png": {
		title: "探索星空",
		titleEn: "Space exploration",
		description: "望远镜、月亮与星球，适合探索、天文与好奇心。",
		category: "explore",
		tags: ["望远镜", "星空", "探索", "物件", "space"],
	},
	"stars-v4.png": {
		title: "收集星光",
		titleEn: "Stars",
		description: "女孩捧着发光的星星，适合希望、成长与梦想。",
		category: "explore",
		tags: ["人物", "星星", "梦想", "成长", "stars"],
	},
	"to-the-moon-v4.png": {
		title: "奔向月球",
		titleEn: "To the moon",
		description: "火箭、星球与月亮，适合目标、梦想与发射。",
		category: "explore",
		tags: ["火箭", "月球", "梦想", "物件", "moon"],
	},
	"cisum-audio-v1.png": {
		title: "音频与黑胶",
		titleEn: "Audio and vinyl",
		description: "深蓝耳机、黑胶唱片、极简播放器与音叉，适合音乐、播客与音频产品。",
		category: "media",
		tags: ["物件", "音频", "耳机", "黑胶", "cisum", "music"],
	},
	"playmoment-tabletop-games-v1.png": {
		title: "桌面棋类合集",
		titleEn: "Tabletop games",
		description: "木质棋盘、黑白棋子、国际象棋骑士、骰子、井字棋、沙漏与积木块组成的桌游合集。",
		category: "media",
		tags: ["物件", "桌游", "棋盘", "游戏", "playmoment", "games"],
	},
	"reelpod-video-v1.png": {
		title: "视频与播客制作",
		titleEn: "Video and podcast",
		description: "场记板、胶片盘、胶片卷、耳机、麦克风与播放器卡片，适合视频和音频内容。",
		category: "media",
		tags: ["物件", "视频", "电影", "播客", "reelpod", "video"],
	},
	"ticktone-metronome-v1.png": {
		title: "木质节拍器",
		titleEn: "Wooden metronome",
		description: "木质金字塔节拍器配黄铜摆锤，旁边有音叉、铜铃与三颗彩球，适合节拍与专注主题。",
		category: "media",
		tags: ["物件", "节拍器", "音乐", "节奏", "ticktone", "metronome"],
	},
	"wakey-break-v1.png": {
		title: "捧杯小憩",
		titleEn: "Warm drink break",
		description: "男生闭眼双手捧着热杯，桌上放着沙漏与蓝色小书，适合休息提醒与放松场景。",
		category: "life",
		tags: ["人物", "休息", "热饮", "沙漏", "wakey", "break"],
	},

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
		category: "feedback",
		tags: ["铃铛", "通知", "提醒", "物件", "bell"],
	},
	"notification-illustration.png": {
		title: "新消息提醒",
		titleEn: "Notification",
		description: "手持信件与铃铛的女性，适合通知、消息与提醒。",
		category: "feedback",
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
		category: "feedback",
		tags: ["人物", "成功", "清单", "确认", "success"],
	},
	"success-v4.png": {
		title: "搞定了",
		titleEn: "Success",
		description: "拿着勾选清单的女性，适合成功、完成与通过验证。",
		category: "feedback",
		tags: ["人物", "成功", "勾选", "验证", "done"],
	},
	"page-not-found-kit-v1.webp": {
		title: "页面未找到（书本版）",
		titleEn: "Page not found kit",
		description: "放大镜、翻开的书与彩色便签，适合 404 与内容未找到提示。",
		category: "states",
		tags: ["404", "未找到", "书本", "放大镜", "page not found"],
	},
	"reading-nook-v1.png": {
		title: "阅读角 · 书与眼镜",
		titleEn: "Reading nook",
		description: "木质书立、精装书与黄铜眼镜组成的安静阅读角。",
		category: "reading",
		tags: ["阅读", "书籍", "眼镜", "书签", "reading"],
	},
	"library-shelf-v1.png": {
		title: "书架与梯子",
		titleEn: "Library shelf",
		description: "摆满彩色书籍的木质书架与移动梯子。",
		category: "reading",
		tags: ["阅读", "书架", "图书馆", "梯子", "library"],
	},
	"design-studio-desk-v1.png": {
		title: "设计桌面 · 草图与工具",
		titleEn: "Design studio desk",
		description: "尺规、铅笔、剪刀与手绘线框草图组成的设计工作台。",
		category: "design",
		tags: ["设计", "草图", "线框", "尺规", "design"],
	},
	"storefront-market-v1.png": {
		title: "市集摊位 · 礼物与购物袋",
		titleEn: "Storefront market",
		description: "木质摊位、礼物盒与手提袋组成的市集小铺。",
		category: "commerce",
		tags: ["电商", "市集", "礼物", "购物袋", "storefront"],
	},
	"bug-hunt-v1.png": {
		title: "捉虫 · 放大镜与甲虫",
		titleEn: "Bug hunt",
		description: "黄铜放大镜、青绿甲虫与齿轮线缆，适合调试与排查主题。",
		category: "development",
		tags: ["编程", "调试", "捉虫", "放大镜", "debug"],
	},
	"server-rack-v1.png": {
		title: "木质机柜 · 三台服务器",
		titleEn: "Server rack",
		description: "带指示灯与线缆的木框服务器机柜。",
		category: "cloud",
		tags: ["云端", "服务器", "机柜", "托管", "server"],
	},
	"smart-desk-gadgets-v1.png": {
		title: "桌面数码 · 手表耳机手机",
		titleEn: "Smart desk gadgets",
		description: "托盘上的智能手表、无线耳机、手机支架与黄铜线缆。",
		category: "devices",
		tags: ["设备", "智能手表", "耳机", "手机", "gadgets"],
	},
	"password-vault-v1.png": {
		title: "保险箱 · 钥匙与挂锁",
		titleEn: "Password vault",
		description: "海军蓝保险箱、黄铜钥匙与系着青色丝带的挂锁。",
		category: "security",
		tags: ["安全", "保险箱", "钥匙", "挂锁", "vault"],
	},
	"podcast-studio-v1.png": {
		title: "播客录音 · 麦克风与耳机",
		titleEn: "Podcast studio",
		description: "黄铜电容麦克风、监听耳机与木质调音台组成的录音设备。",
		category: "media",
		tags: ["影音", "播客", "麦克风", "耳机", "podcast"],
	},
	"piano-keys-v1.png": {
		title: "立式钢琴 · 琴键与乐谱",
		titleEn: "Piano keys",
		description: "木质立式钢琴键盘与夹着乐谱的小谱架。",
		category: "media",
		tags: ["影音", "钢琴", "音乐", "乐谱", "piano"],
	},
	"retro-handheld-v1.png": {
		title: "复古掌机 · 卡带收纳",
		titleEn: "Retro handheld",
		description: "青绿复古掌机与木座上的两支游戏卡带。",
		category: "media",
		tags: ["游戏", "掌机", "复古", "卡带", "handheld"],
	},
	"morning-coffee-v1.png": {
		title: "手冲咖啡 · 磨豆机与壶",
		titleEn: "Morning coffee",
		description: "木质手摇磨豆机、海军蓝手冲壶与咖啡杯。",
		category: "life",
		tags: ["生活", "咖啡", "手冲", "磨豆机", "coffee"],
	},
	"tea-time-v1.png": {
		title: "下午茶 · 茶壶与饼干",
		titleEn: "Tea time",
		description: "青色茶壶、两只茶杯与饼干盘组成的茶点托盘。",
		category: "life",
		tags: ["生活", "茶", "下午茶", "茶具", "tea"],
	},
	"thank-you-note-v1.png": {
		title: "感谢信笺 · 火漆封印",
		titleEn: "Thank-you note",
		description: "珊瑚橙信封、金星火漆印与木质笔搁上的钢笔。",
		category: "feedback",
		tags: ["反馈", "感谢", "信封", "火漆", "stationery"],
	},
	"trophy-award-v1.png": {
		title: "奖杯 · 奖牌与星章",
		titleEn: "Trophy award",
		description: "黄铜奖杯、海军蓝缎带奖牌与五角星奖章。",
		category: "milestones",
		tags: ["成就", "奖杯", "奖牌", "颁奖", "trophy"],
	},
	"graduation-cap-v1.png": {
		title: "毕业 · 学士帽与卷轴",
		titleEn: "Graduation cap",
		description: "海军蓝学士帽、旧书堆与缎带扎起的毕业证书卷轴。",
		category: "milestones",
		tags: ["成就", "毕业", "学士帽", "证书", "graduation"],
	},
	"math-geometry-set-v1.png": {
		title: "几何课 · 尺规与模型",
		titleEn: "Geometry set",
		description: "木质几何体、三角尺、圆规与画着几何草图的线圈本。",
		category: "learning",
		tags: ["几何", "尺规", "模型", "数学", "geometry"],
	},
	"math-abacus-v1.png": {
		title: "珠算与口算 · 木质算盘",
		titleEn: "Abacus",
		description: "木质算盘、木质积木、几何小黑板与黄铜珠盘。",
		category: "learning",
		tags: ["算盘", "珠算", "数学", "算术", "abacus"],
	},
	"optics-prism-v1.png": {
		title: "光学实验 · 三棱镜色散",
		titleEn: "Optics prism",
		description: "深蓝台灯、玻璃三棱镜与色散色卡组成的光学实验装置。",
		category: "learning",
		tags: ["光学", "棱镜", "色散", "实验", "optics"],
	},
	"physics-pendulum-v1.png": {
		title: "物理实验 · 单摆与秒表",
		titleEn: "Pendulum experiment",
		description: "木质单摆支架、黄铜摆锤、翻开的实验笔记本与秒表。",
		category: "learning",
		tags: ["物理", "单摆", "秒表", "实验", "pendulum"],
	},
	"circuit-lab-v1.png": {
		title: "电学实验 · 电池与灯泡",
		titleEn: "Circuit lab",
		description: "木底板上的电池组、发光的灯泡、开关与小电动机。",
		category: "learning",
		tags: ["电学", "电路", "灯泡", "实验", "circuit"],
	},
	"nature-specimen-v1.png": {
		title: "自然观察 · 标本与放大镜",
		titleEn: "Nature specimen",
		description: "装满秋叶的木质标本盒、黄铜放大镜与叶片写生本。",
		category: "learning",
		tags: ["自然", "标本", "放大镜", "观察", "nature"],
	},
	"writing-workshop-v1.png": {
		title: "写作工坊 · 钢笔与稿纸",
		titleEn: "Writing workshop",
		description: "线圈稿纸、海军蓝钢笔、墨水瓶、铅笔筒与黄铜星形镇纸。",
		category: "learning",
		tags: ["写作", "钢笔", "稿纸", "工坊", "writing"],
	},
	"time-manager-v1.png": {
		title: "时间管理 · 沙漏与时钟",
		titleEn: "Time manager",
		description: "黄铜闹钟、沙漏、台历、铅笔与手摇铃。",
		category: "learning",
		tags: ["时间管理", "沙漏", "时钟", "计划", "time"],
	},
	"music-rhythm-v1.png": {
		title: "节奏课 · 木琴与铃鼓",
		titleEn: "Music rhythm",
		description: "彩色木琴、琴槌、铃鼓、手铃与画着音符的节奏卡。",
		category: "learning",
		tags: ["音乐", "节奏", "木琴", "铃鼓", "rhythm"],
	},
	"vision-test-v1.png": {
		title: "视力课堂 · 镜片与试镜箱",
		titleEn: "Vision test",
		description: "几何视标板、眼球模型、试镜箱、黄铜眼镜与折叠擦镜布。",
		category: "learning",
		tags: ["视力", "镜片", "眼镜", "验光", "vision"],
	},
	"finance-ledger-v1.png": {
		title: "记账与理财 · 账本与钱币",
		titleEn: "Finance ledger",
		description: "深蓝布面账本、黄铜计算器、木质钱盒与装满硬币的玻璃罐。",
		category: "commerce",
		tags: ["理财", "记账", "账本", "钱币", "finance"],
	},
	"home-mortgage-v1.png": {
		title: "买房计算 · 房子模型与钥匙",
		titleEn: "Home mortgage",
		description: "木质房子模型、黄铜钥匙、计算器、文件夹与硬币堆。",
		category: "commerce",
		tags: ["买房", "房贷", "房子模型", "钥匙", "mortgage"],
	},
	"mcp-plugboard-v1.png": {
		title: "AI 工具 · 连接器与模块",
		titleEn: "MCP plugboard",
		description: "木质连接板、黄铜插座、芯片与齿轮模块及青绿连接线。",
		category: "development",
		tags: ["AI", "MCP", "连接器", "模块", "tool"],
	},
	"developer-toolbox-v1.png": {
		title: "开发工具箱 · 终端与工具",
		titleEn: "Developer toolbox",
		description: "打开的木制工具箱、黄铜齿轮、手持终端、扳手、螺丝刀与钥匙。",
		category: "development",
		tags: ["开发", "工具箱", "终端", "工具", "toolbox"],
	},
	"system-design-board-v1.png": {
		title: "系统设计 · 节点与连线沙盘",
		titleEn: "System design board",
		description: "木底座上的服务器、队列、数据库、云朵与连线组成的系统沙盘。",
		category: "development",
		tags: ["系统设计", "架构", "节点", "沙盘", "system design"],
	},
	"interview-whiteboard-v1.png": {
		title: "面试白板 · 流程图与马克笔",
		titleEn: "Interview whiteboard",
		description: "木画架白板上的流程图、彩色马克笔、黄铜水杯与线圈本。",
		category: "work",
		tags: ["面试", "白板", "流程图", "算法", "interview"],
	},
	"academic-research-v1.png": {
		title: "学术研读 · 文献与书签",
		titleEn: "Academic research",
		description: "摊开的参考书、索引书签、文献卡片、黄铜眼镜与钢笔，适合学术阅读与资料研读。",
		category: "reading",
		tags: ["学术", "研读", "文献", "书签", "眼镜", "research"],
	},
	"photography-kit-v1.png": {
		title: "摄影创作 · 相机与照片",
		titleEn: "Photography kit",
		description: "青绿相机、黄铜镜头、照片与胶卷，适合摄影、相册与视觉创作主题。",
		category: "media",
		tags: ["摄影", "相机", "照片", "胶卷", "创作", "photography"],
	},
	"travel-planning-v1.png": {
		title: "旅行规划 · 背包与地图",
		titleEn: "Travel planning",
		description: "帆布背包、折叠地图、黄铜指南针与望远镜，适合旅行计划与户外探索。",
		category: "explore",
		tags: ["旅行", "规划", "背包", "地图", "指南针", "travel"],
	},
	"pair-programming-v1.png": {
		title: "结对编程 · 一起解决问题",
		titleEn: "Pair programming",
		description: "两位开发伙伴在木桌前使用同一台笔记本协作，适合结对编程与技术讨论。",
		category: "development",
		tags: ["人物", "结对编程", "协作", "开发", "笔记本", "pair programming"],
	},
	"download-complete-v1.png": {
		title: "下载完成 · 云端文件",
		titleEn: "Download complete",
		description: "云朵、向下箭头、文件夹与完成勾选，适合文件下载与云端保存完成提示。",
		category: "cloud",
		tags: ["下载", "完成", "云端", "文件夹", "勾选", "download"],
	},
	"review-stars-v1.png": {
		title: "用户评价 · 五星反馈",
		titleEn: "Review stars",
		description: "反馈卡片、五颗黄铜星与青绿铅笔，适合用户评价、满意度与意见收集。",
		category: "feedback",
		tags: ["评价", "反馈", "五星", "评论", "满意度", "review"],
	},
	"region-beijing-v1.png": {
		title: "北京 · 天坛祈年殿",
		titleEn: "Beijing · Temple of Heaven",
		description: "天坛祈年殿的蓝色琉璃瓦圆顶、红墙灯笼与金色银杏叶，展现古都北京的地标与秋色。",
		category: "regions",
		tags: ["北京", "天坛", "祈年殿", "古都", "银杏", "地标", "直辖市", "beijing", "地域"],
	},
	"region-tianjin-v1.png": {
		title: "天津 · 天津之眼与海河",
		titleEn: "Tianjin · Tianjin Eye and Hai River",
		description: "横跨海河的天津之眼摩天轮与解放桥钢架，前景一笼热气腾腾的津门包子，展现天津城市风情。",
		category: "regions",
		tags: ["天津", "天津之眼", "摩天轮", "海河", "包子", "解放桥", "直辖市", "tianjin", "地域"],
	},
	"region-hebei-v1.png": {
		title: "河北 · 赵州桥与长城",
		titleEn: "Hebei · Zhaozhou Bridge and Great Wall",
		description: "千年石拱桥赵州桥横跨河面，远处长城蜿蜒于群山之上，岸边点缀白洋淀荷花与柳枝。",
		category: "regions",
		tags: ["河北", "赵州桥", "长城", "石桥", "荷花", "燕赵", "hebei", "地域"],
	},
	"region-shanxi-v1.png": {
		title: "山西 · 平遥古城",
		titleEn: "Shanxi · Pingyao Ancient City",
		description: "平遥古城的灰砖城楼与红灯笼，配一坛山西老陈醋与一束高粱，展现晋商故里的古韵。",
		category: "regions",
		tags: ["山西", "平遥古城", "古城", "城楼", "老陈醋", "晋商", "shanxi", "地域"],
	},
	"region-inner-mongolia-v1.png": {
		title: "内蒙古 · 草原蒙古包",
		titleEn: "Inner Mongolia · Grassland Yurts",
		description: "草原上的白色蒙古包、奔跑的棕色骏马与起伏草坡，展现北方游牧风情。",
		category: "regions",
		tags: ["内蒙古", "蒙古包", "草原", "骏马", "游牧", "呼和浩特", "inner mongolia", "neimenggu", "地域"],
	},
	"region-liaoning-v1.png": {
		title: "辽宁 · 沈阳故宫大政殿",
		titleEn: "Liaoning · Shenyang Imperial Palace",
		description: "沈阳故宫大政殿的八角重檐与黄瓦红墙，点缀银杏叶与远处的海港灯塔，展现辽沈大地的古都气韵。",
		category: "regions",
		tags: ["辽宁", "沈阳故宫", "大政殿", "红墙", "银杏", "liaoning", "shenyang", "地域"],
	},
	"region-jilin-v1.png": {
		title: "吉林 · 长白山天池",
		titleEn: "Jilin · Changbai Mountain Tianchi",
		description: "长白山天池的湛蓝湖水被雪峰环抱，前景雾凇松枝与一汪冒热气的温泉，展现关东第一山的壮美。",
		category: "regions",
		tags: ["吉林", "长白山", "天池", "雾凇", "雪峰", "温泉", "jilin", "changbai", "地域"],
	},
	"region-heilongjiang-v1.png": {
		title: "黑龙江 · 索菲亚教堂与冰城",
		titleEn: "Heilongjiang · Saint Sophia Cathedral and Ice City",
		description: "哈尔滨圣索菲亚教堂的绿色洋葱顶与红砖墙，配雪花、松枝和一座冰雕城堡，展现北国冰城风情。",
		category: "regions",
		tags: ["黑龙江", "哈尔滨", "索菲亚教堂", "冰雕", "冰雪", "教堂", "heilongjiang", "harbin", "地域"],
	},
	"region-shanghai-v1.png": {
		title: "上海 · 东方明珠与陆家嘴",
		titleEn: "Shanghai · Oriental Pearl Tower and Lujiazui",
		description: "东方明珠广播电视塔与陆家嘴摩天楼群矗立黄浦江畔，配一朵白玉兰，展现魔都天际线。",
		category: "regions",
		tags: ["上海", "东方明珠", "陆家嘴", "黄浦江", "天际线", "白玉兰", "直辖市", "shanghai", "地域"],
	},
	"region-jiangsu-v1.png": {
		title: "江苏 · 苏州园林",
		titleEn: "Jiangsu · Suzhou Classical Garden",
		description: "苏州园林的飞檐亭台、花窗假山、小桥流水与一枝梅花，展现江南水乡的雅致。",
		category: "regions",
		tags: ["江苏", "苏州", "园林", "亭台", "小桥流水", "梅花", "jiangsu", "suzhou", "地域"],
	},
	"region-zhejiang-v1.png": {
		title: "浙江 · 西湖三潭印月",
		titleEn: "Zhejiang · West Lake and Three Pools Mirroring the Moon",
		description: "西湖湖面上的三潭印月石塔、远处的雷峰塔、石拱桥与荷叶荷花，展现江南诗意。",
		category: "regions",
		tags: ["浙江", "杭州", "西湖", "三潭印月", "雷峰塔", "荷叶", "zhejiang", "hangzhou", "地域"],
	},
	"region-anhui-v1.png": {
		title: "安徽 · 黄山迎客松",
		titleEn: "Anhui · Mount Huangshan Welcoming Pine",
		description: "黄山峭壁上的迎客松与翻涌云海，远处点缀白墙黛瓦的徽派马头墙，展现徽州山水。",
		category: "regions",
		tags: ["安徽", "黄山", "迎客松", "云海", "徽派建筑", "anhui", "huangshan", "地域"],
	},
	"region-fujian-v1.png": {
		title: "福建 · 客家土楼",
		titleEn: "Fujian · Hakka Tulou",
		description: "福建圆形客家土楼的黄土墙与黛瓦屋顶，配武夷山峦、茶园与青花茶盏，展现闽地风情。",
		category: "regions",
		tags: ["福建", "土楼", "客家", "武夷山", "茶", "fujian", "tulou", "地域"],
	},
	"region-jiangxi-v1.png": {
		title: "江西 · 滕王阁与青花瓷",
		titleEn: "Jiangxi · Tengwang Pavilion and Blue-and-White Porcelain",
		description: "赣江之滨的滕王阁飞檐楼阁，配一只青花瓷瓶与庐山云雾，展现江西人文山水。",
		category: "regions",
		tags: ["江西", "滕王阁", "青花瓷", "景德镇", "楼阁", "jiangxi", "地域"],
	},
	"region-shandong-v1.png": {
		title: "山东 · 泰山日出",
		titleEn: "Shandong · Mount Tai Sunrise",
		description: "泰山之巅的日出、云海与古松，沿着石阶登上南天门古亭，展现齐鲁大地的雄伟。",
		category: "regions",
		tags: ["山东", "泰山", "日出", "云海", "松树", "五岳", "shandong", "taishan", "地域"],
	},
	"region-henan-v1.png": {
		title: "河南 · 龙门石窟与洛阳牡丹",
		titleEn: "Henan · Longmen Grottoes and Luoyang Peony",
		description: "龙门石窟卢舍那大佛的慈祥面容与崖壁龛窟，配盛开的洛阳牡丹，展现中原文化底蕴。",
		category: "regions",
		tags: ["河南", "龙门石窟", "卢舍那大佛", "洛阳", "牡丹", "henan", "luoyang", "地域"],
	},
	"region-hubei-v1.png": {
		title: "湖北 · 黄鹤楼与樱花",
		titleEn: "Hubei · Yellow Crane Tower and Cherry Blossoms",
		description: "蛇山之巅的黄鹤楼金瓦飞檐，长江大桥与盛开的樱花相伴，展现江城武汉的春色。",
		category: "regions",
		tags: ["湖北", "武汉", "黄鹤楼", "樱花", "长江", "hubei", "wuhan", "地域"],
	},
	"region-hunan-v1.png": {
		title: "湖南 · 张家界峰林",
		titleEn: "Hunan · Zhangjiajie Peaks",
		description: "张家界的石英砂岩峰林拔地而起，云雾缭绕，松树点缀崖顶，展现湘西奇峰秀水。",
		category: "regions",
		tags: ["湖南", "张家界", "峰林", "云雾", "砂岩峰", "hunan", "zhangjiajie", "地域"],
	},
	"region-guangdong-v1.png": {
		title: "广东 · 广州塔与早茶",
		titleEn: "Guangdong · Canton Tower and Dim Sum",
		description: "广州塔小蛮腰与珠江新城天际线，配一笼广式点心和一朵红木棉，展现岭南都会风情。",
		category: "regions",
		tags: ["广东", "广州", "广州塔", "小蛮腰", "早茶", "点心", "木棉", "guangdong", "guangzhou", "地域"],
	},
	"region-guangxi-v1.png": {
		title: "广西 · 桂林山水",
		titleEn: "Guangxi · Guilin Landscape",
		description: "漓江两岸的桂林喀斯特峰林、江上竹筏与戴斗笠的渔翁，配一只鸬鹚和象鼻山远景。",
		category: "regions",
		tags: ["广西", "桂林", "漓江", "喀斯特", "竹筏", "山水", "guangxi", "guilin", "地域"],
	},
	"region-hainan-v1.png": {
		title: "海南 · 椰风海韵",
		titleEn: "Hainan · Coconut Palms and Sea Breeze",
		description: "碧海银沙上的椰林、帆船与冲浪板，配几朵白色鸡蛋花，展现南海海岛度假风情。",
		category: "regions",
		tags: ["海南", "三亚", "椰林", "海滩", "帆船", "海岛", "hainan", "sanya", "地域"],
	},
	"region-chongqing-v1.png": {
		title: "重庆 · 洪崖洞与山城火锅",
		titleEn: "Chongqing · Hongyadong and Hotpot",
		description: "嘉陵江畔层层叠叠的洪崖洞吊脚楼灯火暖黄，空中长江索道驶过，前景一锅沸腾的九宫格火锅。",
		category: "regions",
		tags: ["重庆", "洪崖洞", "吊脚楼", "火锅", "长江索道", "山城", "直辖市", "chongqing", "地域"],
	},
	"region-sichuan-v1.png": {
		title: "四川 · 熊猫与竹林",
		titleEn: "Sichuan · Giant Panda and Bamboo Grove",
		description: "大熊猫坐在竹林中啃竹子，远处是九寨沟般的彩林雪山，身旁放着一碗盖碗茶，展现天府之国的闲适。",
		category: "regions",
		tags: ["四川", "成都", "大熊猫", "熊猫", "竹子", "盖碗茶", "sichuan", "panda", "地域"],
	},
	"region-guizhou-v1.png": {
		title: "贵州 · 黄果树瀑布",
		titleEn: "Guizhou · Huangguoshu Waterfall",
		description: "黄果树大瀑布从崖壁倾泻而下，水雾中现出彩虹，崖边点缀苗寨吊脚楼与山茶花。",
		category: "regions",
		tags: ["贵州", "黄果树瀑布", "瀑布", "苗寨", "吊脚楼", "guizhou", "地域"],
	},
	"region-yunnan-v1.png": {
		title: "云南 · 玉龙雪山与三塔",
		titleEn: "Yunnan · Jade Dragon Snow Mountain and Three Pagodas",
		description: "玉龙雪山雪峰下的洱海碧波与大理崇圣寺三塔，前景山茶花盛开，展现彩云之南的壮丽。",
		category: "regions",
		tags: ["云南", "大理", "丽江", "玉龙雪山", "洱海", "三塔", "山茶花", "yunnan", "dali", "地域"],
	},
	"region-tibet-v1.png": {
		title: "西藏 · 布达拉宫",
		titleEn: "Tibet · Potala Palace",
		description: "依山而建的布达拉宫红白宫墙与金顶，背后雪峰连绵，彩色经幡随风飘扬。",
		category: "regions",
		tags: ["西藏", "拉萨", "布达拉宫", "雪山", "经幡", "xizang", "tibet", "lhasa", "地域"],
	},
	"region-shaanxi-v1.png": {
		title: "陕西 · 兵马俑与大雁塔",
		titleEn: "Shaanxi · Terracotta Warriors and Giant Wild Goose Pagoda",
		description: "两尊神态各异的兵马俑与远处的大雁塔、西安城墙，展现十三朝古都的历史厚度。",
		category: "regions",
		tags: ["陕西", "西安", "兵马俑", "大雁塔", "城墙", "shaanxi", "xian", "地域"],
	},
	"region-gansu-v1.png": {
		title: "甘肃 · 敦煌莫高窟与驼队",
		titleEn: "Gansu · Mogao Caves and Camel Caravan",
		description: "敦煌莫高窟依崖而建的九层楼阁，沙漠中一队骆驼缓行，展现丝路古道风情。",
		category: "regions",
		tags: ["甘肃", "敦煌", "莫高窟", "九层楼", "骆驼", "丝路", "gansu", "dunhuang", "地域"],
	},
	"region-qinghai-v1.png": {
		title: "青海 · 青海湖与油菜花",
		titleEn: "Qinghai · Qinghai Lake and Rapeseed Fields",
		description: "青海湖湛蓝湖水与远山，前景金黄油菜花田、一头牦牛和彩色经幡，展现高原盛夏。",
		category: "regions",
		tags: ["青海", "青海湖", "油菜花", "牦牛", "高原", "qinghai", "地域"],
	},
	"region-ningxia-v1.png": {
		title: "宁夏 · 西夏王陵与沙丘",
		titleEn: "Ningxia · Western Xia Tombs and Sand Dunes",
		description: "贺兰山下的西夏王陵夯土陵台、黄河九曲与金黄沙丘，配一捧红枸杞，展现塞上江南。",
		category: "regions",
		tags: ["宁夏", "银川", "西夏王陵", "沙坡头", "黄河", "枸杞", "ningxia", "yinchuan", "地域"],
	},
	"region-xinjiang-v1.png": {
		title: "新疆 · 天山与葡萄沟",
		titleEn: "Xinjiang · Tianshan Mountains and Grape Valley",
		description: "天山雪峰下葡萄架挂满紫绿葡萄，一匹骆驼卧在身旁，配一张烤馕，展现西域大美风光。",
		category: "regions",
		tags: ["新疆", "乌鲁木齐", "天山", "葡萄沟", "葡萄", "骆驼", "xinjiang", "tianshan", "地域"],
	},
	"region-hong-kong-v1.png": {
		title: "香港 · 维港天际线与天星小轮",
		titleEn: "Hong Kong · Victoria Harbour and Star Ferry",
		description: "维多利亚港两岸的摩天楼群与中银大厦几何立面，一艘绿白相间的天星小轮驶过海面，展现东方之珠。",
		category: "regions",
		tags: ["香港", "维多利亚港", "天星小轮", "中银大厦", "天际线", "hong kong", "香港特别行政区", "地域"],
	},
	"region-macau-v1.png": {
		title: "澳门 · 大三巴牌坊与葡式蛋挞",
		titleEn: "Macau · Ruins of St. Paul's and Egg Tarts",
		description: "澳门大三巴牌坊的石砌立面与阶梯，配一只葡式蛋挞、葡式碎石路和一朵莲花，展现濠江中西交融。",
		category: "regions",
		tags: ["澳门", "大三巴牌坊", "葡式蛋挞", "莲花", "macau", "macao", "澳门特别行政区", "地域"],
	},
	"region-taiwan-v1.png": {
		title: "台湾 · 台北101与阿里山",
		titleEn: "Taiwan · Taipei 101 and Alishan",
		description: "台北101塔楼、阿里山红色小火车与日月潭山湖，配一朵兰花，展现宝岛风光。",
		category: "regions",
		tags: ["台湾", "台北101", "阿里山", "小火车", "日月潭", "taiwan", "taipei", "地域"],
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
	"../assets/illustrations/**/*.{png,webp}",
	{ eager: true, import: "default" },
) as Record<string, ImageMetadata>;

const urlModules = import.meta.glob(
	"../assets/illustrations/**/*.{png,webp}",
	{ eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const assetInfoMap = assetInfo as Record<
	string,
	{ width: number; height: number; bytes: number; transparent: boolean }
>;

const relPathOf = (modulePath: string) => {
	const match = modulePath.match(/(?:^|\/)assets\/illustrations\/(.+)$/);
	return match ? match[1] : modulePath;
};

const imageByPath = new Map<string, ImageMetadata>();
for (const [modulePath, image] of Object.entries(imageModules)) {
	imageByPath.set(relPathOf(modulePath), image);
}

const urlByPath = new Map<string, string>();
for (const [modulePath, url] of Object.entries(urlModules)) {
	urlByPath.set(relPathOf(modulePath), url);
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
	styleId: StyleId;
	styleName: string;
	styleNameEn: string;
	sceneId: string;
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

const slugOf = (name: string) => name.replace(/\.(png|webp)$/i, "");

interface AssetSource {
	styleId: StyleId;
	/** 相对 `src/assets/illustrations/` 的路径，形如 `<styleId>/<file>` */
	path: string;
	sceneId: string;
	meta: RawMeta;
}

interface StyleVariantSource {
	style: StyleId;
	file: string;
	/** 复用默认风格资源的 slug 作为场景 id，用于风格间切换 */
	scene: string;
	meta: RawMeta;
}

/**
 * 非默认风格的独立文案；按 `style` + `scene` 匹配，未登记的场景复用默认风格元数据。
 */
const CUSTOM_STYLE_VARIANTS: StyleVariantSource[] = [
	{
		style: "clean-flat",
		file: "kuzee-notes-v1.png",
		scene: "kuzee-notes-v1",
		meta: {
			title: "伏案写笔记",
			titleEn: "Taking notes",
			description:
				"女生在木桌前用钢笔写笔记，配笔记本、书堆与咖啡，清透扁平风格的学习场景。",
			category: "learning",
			tags: ["人物", "笔记", "学习", "书写", "扁平", "notes"],
		},
	},
	{
		style: "clean-flat",
		file: "accessibility-illustration-v4.png",
		scene: "accessibility-illustration-v4",
		meta: {
			title: "无障碍学习",
			titleEn: "Accessible learning",
			description:
				"使用轮椅的女性在书桌前使用电脑，适合无障碍与包容主题。",
			category: "learning",
			tags: ["人物", "无障碍", "轮椅", "学习", "accessibility", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "goal-setting-v4.png",
		scene: "goal-setting-v4",
		meta: {
			title: "目标与计划",
			titleEn: "Goal setting",
			description:
				"手捧计划本的女性，旗帜与星光点缀，适合目标设定与成长。",
			category: "learning",
			tags: ["人物", "目标", "计划", "成长", "goal", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "idea-lightbulb-illustration.png",
		scene: "idea-lightbulb-illustration",
		meta: {
			title: "灵感灯泡",
			titleEn: "Idea lightbulb",
			description:
				"发光的灯泡与闪电符号，适合创意、灵感和提示。",
			category: "learning",
			tags: ["灵感", "灯泡", "创意", "物件", "idea", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "notes-v4.png",
		scene: "notes-v4",
		meta: {
			title: "笔记与记录",
			titleEn: "Notes",
			description:
				"摊开的线圈笔记本、钢笔与便签，适合学习笔记与记录。",
			category: "learning",
			tags: ["笔记", "文具", "记录", "物件", "notes", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "school-teacher-v4.png",
		scene: "school-teacher-v4",
		meta: {
			title: "课堂辅导",
			titleEn: "School teacher",
			description:
				"老师陪伴孩子读书，适合基础教育、课堂与亲子学习。",
			category: "learning",
			tags: ["人物", "老师", "孩子", "课堂", "teacher", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "teacher-v4.png",
		scene: "teacher-v4",
		meta: {
			title: "一对一讲解",
			titleEn: "Teacher",
			description:
				"老师与学生一起看书讨论，适合辅导、教学与答疑。",
			category: "learning",
			tags: ["人物", "老师", "学生", "辅导", "tutor", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "course-study-kit-v1.png",
		scene: "course-study-kit-v1",
		meta: {
			title: "课程学习 · 书本笔记",
			titleEn: "Course study kit",
			description:
				"叠放的教材、打开的学习笔记与铅笔，适合课程目录与学习计划。",
			category: "learning",
			tags: ["课程", "笔记", "教材", "学习", "course", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "experiment-discovery-kit-v1.png",
		scene: "experiment-discovery-kit-v1",
		meta: {
			title: "实验探索 · 几何化学",
			titleEn: "Experiment discovery",
			description:
				"几何书本、圆规、烧杯与分子模型，适合实验课程与科学探索。",
			category: "learning",
			tags: ["实验", "几何", "化学", "探索", "experiment", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "math-geometry-set-v1.png",
		scene: "math-geometry-set-v1",
		meta: {
			title: "几何课 · 尺规与模型",
			titleEn: "Geometry set",
			description:
				"木质几何体、三角尺、圆规与画着几何草图的线圈本。",
			category: "learning",
			tags: ["几何", "尺规", "模型", "数学", "geometry", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "math-abacus-v1.png",
		scene: "math-abacus-v1",
		meta: {
			title: "珠算与口算 · 木质算盘",
			titleEn: "Abacus",
			description:
				"木质算盘、木质积木、几何小黑板与黄铜珠盘。",
			category: "learning",
			tags: ["算盘", "珠算", "数学", "算术", "abacus", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "optics-prism-v1.png",
		scene: "optics-prism-v1",
		meta: {
			title: "光学实验 · 三棱镜色散",
			titleEn: "Optics prism",
			description:
				"深蓝台灯、玻璃三棱镜与色散色卡组成的光学实验装置。",
			category: "learning",
			tags: ["光学", "棱镜", "色散", "实验", "optics", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "physics-pendulum-v1.png",
		scene: "physics-pendulum-v1",
		meta: {
			title: "物理实验 · 单摆与秒表",
			titleEn: "Pendulum experiment",
			description:
				"木质单摆支架、黄铜摆锤、翻开的实验笔记本与秒表。",
			category: "learning",
			tags: ["物理", "单摆", "秒表", "实验", "pendulum", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "circuit-lab-v1.png",
		scene: "circuit-lab-v1",
		meta: {
			title: "电学实验 · 电池与灯泡",
			titleEn: "Circuit lab",
			description:
				"木底板上的电池组、发光的灯泡、开关与小电动机。",
			category: "learning",
			tags: ["电学", "电路", "灯泡", "实验", "circuit", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "nature-specimen-v1.png",
		scene: "nature-specimen-v1",
		meta: {
			title: "自然观察 · 标本与放大镜",
			titleEn: "Nature specimen",
			description:
				"装满秋叶的木质标本盒、黄铜放大镜与叶片写生本。",
			category: "learning",
			tags: ["自然", "标本", "放大镜", "观察", "nature", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "writing-workshop-v1.png",
		scene: "writing-workshop-v1",
		meta: {
			title: "写作工坊 · 钢笔与稿纸",
			titleEn: "Writing workshop",
			description:
				"线圈稿纸、海军蓝钢笔、墨水瓶、铅笔筒与黄铜星形镇纸。",
			category: "learning",
			tags: ["写作", "钢笔", "稿纸", "工坊", "writing", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "time-manager-v1.png",
		scene: "time-manager-v1",
		meta: {
			title: "时间管理 · 沙漏与时钟",
			titleEn: "Time manager",
			description: "黄铜闹钟、沙漏、台历、铅笔与手摇铃。",
			category: "learning",
			tags: ["时间管理", "沙漏", "时钟", "计划", "time", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "music-rhythm-v1.png",
		scene: "music-rhythm-v1",
		meta: {
			title: "节奏课 · 木琴与铃鼓",
			titleEn: "Music rhythm",
			description:
				"彩色木琴、琴槌、铃鼓、手铃与画着音符的节奏卡。",
			category: "learning",
			tags: ["音乐", "节奏", "木琴", "铃鼓", "rhythm", "扁平"],
		},
	},
	{
		style: "clean-flat",
		file: "vision-test-v1.png",
		scene: "vision-test-v1",
		meta: {
			title: "视力课堂 · 镜片与试镜箱",
			titleEn: "Vision test",
			description:
				"几何视标板、眼球模型、试镜箱、黄铜眼镜与折叠擦镜布。",
			category: "learning",
			tags: ["视力", "镜片", "眼镜", "验光", "vision", "扁平"],
		},
	},
	{
		style: "line-wash",
		file: "kuzee-notes-v1.png",
		scene: "kuzee-notes-v1",
		meta: {
			title: "伏案写笔记",
			titleEn: "Taking notes",
			description:
				"女生在木桌前用钢笔写笔记，旁边放着书堆与木盒，轻线淡彩风格的学习场景。",
			category: "learning",
			tags: ["人物", "笔记", "学习", "书写", "kuzee", "notes", "淡彩"],
		},
	},
	{
		style: "line-wash",
		file: "kaoyan-entry-practice-v1.webp",
		scene: "kaoyan-entry-practice-v1",
		meta: {
			title: "考研刷题 · 答题练习",
			titleEn: "Kaoyan practice",
			description:
				"答题卡、红勾、沙漏与文具，适合考研刷题练习与模拟测试入口，轻线淡彩风格。",
			category: "exams",
			tags: ["考研", "刷题", "答题卡", "沙漏", "practice", "淡彩"],
		},
	},
];

const baseSources: AssetSource[] = Object.entries(META).map(([file, meta]) => ({
	styleId: DEFAULT_STYLE_ID,
	path: `${DEFAULT_STYLE_ID}/${file}`,
	sceneId: slugOf(file),
	meta,
}));

const baseSourceByFile = new Map(
	baseSources.map((source) => [source.path.slice(DEFAULT_STYLE_ID.length + 1), source] as const),
);

const variantStyleIds = STYLES.map((style) => style.id).filter(
	(id) => id !== DEFAULT_STYLE_ID,
);

const variantSources: AssetSource[] = [];
for (const base of baseSources) {
	for (const styleId of variantStyleIds) {
		const customVariant = CUSTOM_STYLE_VARIANTS.find(
			(variant) => variant.scene === base.sceneId && variant.style === styleId,
		);
		const file =
			customVariant?.file ??
			["png", "webp"]
				.map((extension) => `${base.sceneId}.${extension}`)
				.find((name) => imageByPath.has(`${styleId}/${name}`));
		if (!file) continue;
		variantSources.push({
			styleId,
			path: `${styleId}/${file}`,
			sceneId: base.sceneId,
			meta: customVariant?.meta ?? base.meta,
		});
	}
}

for (const variant of CUSTOM_STYLE_VARIANTS) {
	if (!STYLE_MAP[variant.style] || variant.style === DEFAULT_STYLE_ID) {
		throw new Error(`Invalid variant style: ${variant.style}`);
	}
	if (
		!variantSources.some(
			(source) =>
				source.styleId === variant.style &&
				source.sceneId === variant.scene &&
				source.path === `${variant.style}/${variant.file}`,
		)
	) {
		throw new Error(
			`Unmatched style variant entry: ${variant.style}/${variant.file} (${variant.scene})`,
		);
	}
}

const baseSceneIds = new Set(baseSources.map((source) => source.sceneId));
for (const variant of variantSources) {
	if (!baseSceneIds.has(variant.sceneId)) {
		throw new Error(
			`Unknown scene '${variant.sceneId}' for style variant ${variant.path}`,
		);
	}
}

const makeIllustration = (source: AssetSource, index: number): Illustration => {
	const { styleId, path: assetPath, sceneId, meta } = source;
	const info = assetInfoMap[assetPath];
	const image = imageByPath.get(assetPath);
	const originalUrl = urlByPath.get(assetPath);
	if (!info || !image || !originalUrl) {
		throw new Error(`Missing asset data for ${assetPath}`);
	}
	const format = assetPath.endsWith(".webp") ? "WebP" : "PNG";
	const ext = format === "WebP" ? ".webp" : ".png";
	const slug = styleId === DEFAULT_STYLE_ID ? sceneId : `${sceneId}-${styleId}`;
	const style = STYLE_MAP[styleId];
	const categoryLabel = CATEGORY_MAP[meta.category].label;
	const transparent = info.transparent;
	const formatLabel = transparent
		? format === "PNG"
			? "PNG 透明"
			: "WebP 透明"
		: meta.category === "background"
			? "WebP 背景"
			: format === "WebP"
				? "WebP 插画"
				: "PNG 插画";
	const sizeLabel = formatFileSize(info.bytes);
	return {
		slug,
		file: `${slug}${ext}`,
		title: meta.title,
		titleEn: meta.titleEn,
		description: meta.description,
		category: meta.category,
		categoryLabel,
		styleId,
		styleName: style.name,
		styleNameEn: style.nameEn,
		sceneId,
		tags: meta.tags,
		format,
		formatLabel,
		transparent,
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
			style.name,
			style.nameEn,
			format,
			formatLabel,
			slug,
			...meta.tags,
		]
			.join(" ")
			.toLowerCase(),
	};
};

const orderedBaseFiles = (() => {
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

const variantsByScene = new Map<string, AssetSource[]>();
for (const variant of variantSources) {
	const list = variantsByScene.get(variant.sceneId) ?? [];
	list.push(variant);
	variantsByScene.set(variant.sceneId, list);
}
for (const list of variantsByScene.values()) {
	list.sort(
		(a, b) => STYLE_MAP[a.styleId].order - STYLE_MAP[b.styleId].order,
	);
}

const orderedSources: AssetSource[] = [];
for (const file of orderedBaseFiles) {
	const base = baseSourceByFile.get(file);
	if (!base) throw new Error(`Missing base source for ${file}`);
	orderedSources.push(base);
	orderedSources.push(...(variantsByScene.get(base.sceneId) ?? []));
}

export const illustrations: Illustration[] = orderedSources.map((source, index) =>
	makeIllustration(source, index),
);

export const illustrationBySlug = new Map(
	illustrations.map((illustration) => [illustration.slug, illustration]),
);

const allAssets = Object.keys(assetInfoMap).sort();
const expectedPaths = new Set(orderedSources.map((source) => source.path));
const missingMeta = allAssets.filter((path) => !expectedPaths.has(path));
const unknownMeta = [...expectedPaths].filter((path) => !(path in assetInfoMap));
const unindexedImages = [...imageByPath.keys()].filter(
	(path) => !expectedPaths.has(path),
);
if (
	missingMeta.length > 0 ||
	unknownMeta.length > 0 ||
	unindexedImages.length > 0
) {
	throw new Error(
		`Illustration metadata mismatch. Missing: [${missingMeta.join(", ")}], unknown: [${unknownMeta.join(", ")}], unindexed: [${unindexedImages.join(", ")}]`,
	);
}

const sceneIllustrations = new Map<string, Illustration[]>();
for (const item of illustrations) {
	const list = sceneIllustrations.get(item.sceneId) ?? [];
	list.push(item);
	sceneIllustrations.set(item.sceneId, list);
}
for (const list of sceneIllustrations.values()) {
	list.sort(
		(a, b) => STYLE_MAP[a.styleId].order - STYLE_MAP[b.styleId].order,
	);
}

/** 返回同一场景在所有风格下的资源，按风格顺序排列。 */
export function getSceneIllustrations(sceneId: string): Illustration[] {
	return sceneIllustrations.get(sceneId) ?? [];
}

export const libraryStats = {
	total: illustrations.length,
	png: illustrations.filter((item) => item.format === "PNG").length,
	webp: illustrations.filter((item) => item.format === "WebP").length,
	transparent: illustrations.filter((item) => item.transparent).length,
	background: illustrations.filter((item) => item.category === "background").length,
	categories: CATEGORIES.length,
	styles: STYLES.length,
};

export const categoryCounts = Object.fromEntries(
	CATEGORIES.map((category) => [
		category.id,
		illustrations.filter((item) => item.category === category.id).length,
	]),
) as Record<CategoryId, number>;

export const styleCounts = Object.fromEntries(
	STYLES.map((style) => [
		style.id,
		illustrations.filter((item) => item.styleId === style.id).length,
	]),
) as Record<StyleId, number>;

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
