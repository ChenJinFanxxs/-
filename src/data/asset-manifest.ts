export type V2AssetStatus = "used" | "available" | "source-only" | "needs-authorization" | "excluded";

export type AssetManifestItem = {
  originalName: string;
  outputName?: string;
  src?: string;
  description: string;
  category: "portrait" | "project" | "reading" | "life" | "travel" | "event" | "sports" | "source";
  pages: string[];
  section: string;
  sanitized: boolean;
  needsAuthorization: boolean;
  used: boolean;
  alt: string;
  status: V2AssetStatus;
};

type PublicAsset = [string, string, string, AssetManifestItem["category"], string[], string, string];

const publicAssets: PublicAsset[] = [
  ["378db250d1c78ffdc49796471c1ff77f.png", "books-stack.webp", "床单上的心理学、成长与商业书籍", "reading", ["/", "/reading/", "/life/"], "阅读现场", "床单上排列的心理学与成长类书籍"],
  ["微信图片_20260719134312_3704_10.jpg", "reading-cafe.webp", "咖啡馆里的纸质书与电脑", "reading", ["/reading/", "/life/"], "移动阅读", "咖啡馆桌面上的纸质书和笔记本电脑"],
  ["微信图片_20260719134312_3705_10.jpg", "reading-project-desk.webp", "书籍、显示器和电脑组成的工作台", "project", ["/", "/reading/", "/journal/"], "工作台", "堆放书籍并打开两台电脑的个人工作台"],
  ["微信图片_20260719134312_3706_10.jpg", "reading-library.webp", "书架、台灯、手写笔记和电子阅读设备", "reading", ["/reading/", "/life/"], "书桌", "书架前摆放台灯、笔记和电子阅读设备的书桌"],
  ["微信图片_20260719134312_3707_10.jpg", "journal-writing.webp", "穿小丑鱼图案衣服书写笔记", "life", ["/journal/", "/projects/campus/"], "记录", "穿小丑鱼图案衣服在本子上书写笔记"],
  ["微信图片_20260719134312_3708_10.jpg", "meal-table.webp", "一桌家常饭菜", "life", ["/life/"], "认真吃饭", "摆有米饭、汤和家常菜的餐桌"],
  ["微信图片_20260719134312_3709_10.jpg", "campus-departure.webp", "拉着行李走出广东海洋大学校门", "travel", ["/", "/projects/campus/", "/life/"], "出发", "拉着行李走向广东海洋大学校门"],
  ["微信图片_20260719134312_3710_10.jpg", "editing-studio.webp", "多屏内容制作、笔记与书籍工作台", "project", ["/", "/projects/", "/projects/shenzhou/"], "内容与项目", "同时打开剪辑软件、笔记和书籍的多屏工作台"],
  ["微信图片_20260719134312_3712_10.jpg", "night-food.webp", "不包含可识别人脸的夜间聚餐", "life", ["/life/"], "夜晚", "夜间桌面上的食物、饮料和餐具"],
  ["微信图片_20260719134322_3715_10.jpg", "running-1016.webp", "10.16 公里户外跑步记录", "sports", ["/about/", "/life/"], "运动", "显示十点一六公里路线与配速的跑步记录"],
  ["微信图片_20260719134322_3719_10.jpg", "toast-hands.webp", "只出现手和饮料的聚餐举杯", "life", ["/", "/life/"], "朋友与相聚", "聚餐时从四周伸向桌面中央的举杯画面"],
  ["微信图片_20260719134322_3720_10.jpg", "conference-pass.webp", "心理学应用发展大会手册与现场", "event", ["/", "/life/", "/journal/"], "线下学习", "心理学应用发展大会现场与手持会议手册"],
  ["微信图片_20260719134322_3721_10.jpg", "conference-stage.webp", "心理学应用发展大会舞台与本人现场照", "event", ["/", "/life/"], "会议与活动", "心理学应用发展大会蓝色主舞台前的个人现场照"],
  ["微信图片_20260719134323_3722_10.jpg", "cafe-meal.webp", "咖啡馆的一餐与随身笔记", "life", ["/life/"], "城市日常", "咖啡馆桌面上的餐食、饮料和随身笔记"],
  ["微信图片_20260719135130_3723_10.png", "portrait-window.webp", "海边落地窗前的个人侧面照", "portrait", ["/", "/about/", "/life/"], "Hero / 海边", "海边落地窗前望向远处的个人侧面照"],
  ["微信图片_20260719135144_3724_10.png", "xianyu-data-week.webp", "闲鱼小铺七日真实经营数据", "project", ["/", "/projects/", "/projects/xianyu/"], "真实数据", "闲鱼小铺七日曝光、浏览、询单、订单和支付数据截图"],
  ["微信图片_20260719135149_3725_10.png", "xianyu-metrics-1042.webp", "裁掉头像与昵称的闲鱼经营数据", "project", ["/projects/xianyu/"], "经营变化", "显示曝光、浏览、订单和支付金额的脱敏闲鱼经营数据"],
  ["微信图片_20260719135155_3726_10.png", "xianyu-metrics-1260.webp", "另一阶段的脱敏闲鱼经营数据", "project", ["/projects/xianyu/"], "经营变化", "另一阶段显示订单与支付金额的脱敏闲鱼经营数据"],
  ["微信图片_20260719135233_3735_10.png", "running-log.webp", "四次十公里以上跑步记录", "sports", ["/about/", "/life/"], "运动", "四次十公里以上户外跑步路线与数据记录"],
  ["微信图片_20260719135240_3736_10.png", "food-collage.webp", "校园与日常饮食拼图", "life", ["/life/"], "日常饮食", "记录早餐、夜宵和日常餐食的九宫格拼图"],
];

export const assetManifest: AssetManifestItem[] = [
  ...publicAssets.map(([originalName, outputName, description, category, pages, section, alt], index) => ({
    originalName,
    outputName,
    src: `/media/v2/${outputName}`,
    description,
    category,
    pages,
    section,
    sanitized: true,
    needsAuthorization: false,
    used: ![8, 9].includes(index),
    alt,
    status: ([8, 9].includes(index) ? "available" : "used") as V2AssetStatus,
  })),
  {
    originalName: "微信图片_20260719134322_3716_10.jpg 等 3 张",
    description: "超长读书朋友圈截图，只提取书目和文字结构，不原图展示。",
    category: "source",
    pages: ["/reading/", "/journal/"],
    section: "内容来源",
    sanitized: false,
    needsAuthorization: false,
    used: false,
    alt: "",
    status: "source-only",
  },
  {
    originalName: "微信图片_20260719134312_3711_10.jpg 等 10 张",
    description: "包含朋友正脸、集体合照、第三方昵称或无法确认授权的人物素材。",
    category: "source",
    pages: [],
    section: "待授权",
    sanitized: false,
    needsAuthorization: true,
    used: false,
    alt: "",
    status: "needs-authorization",
  },
];