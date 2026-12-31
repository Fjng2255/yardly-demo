(function () {
  "use strict";

  const RATE = 7.2;

  const I18N = {
    zh: {
      navHome: "首页", navCity: "同城", navPublish: "发布", navWant: "求购", navMsg: "消息", navMe: "我的", svc: "服务",
      search: "搜索商品、求购、服务", forYou: "猜你喜欢", wants: "求购精选", services: "服务与定制", searchHistory: "搜索历史", hotSearch: "热门搜索", imgSearch: "图搜", voiceSearch: "语音", searchResults: "搜索结果", clear: "清空", noResult: "没有找到相关商品",
      sortDefault: "综合", sortNew: "最新", sortPriceAsc: "价格↑", sortPriceDesc: "价格↓", filter: "筛选",
      catAll: "全部", catWatch: "手表", catDigital: "数码", catSecond: "二手", catAnime: "动漫周边", catHandmade: "手工", catCollect: "收藏品", catOther: "其他",
      localTitle: "同城好物", localSub: "本地自提 · 见面交易更放心", mapTip: "开启定位后，展示你附近的商品和自提点",
      wantTitle: "求购广场", wantSub: "发布你的需求，让卖家来找你", budget: "预算", urgent: "急收", replies: "人响应", wantMe: "我也要",
      msgTitle: "消息", sysNotice: "系统通知",
      meTitle: "我的", credit: "信用分", goodRate: "好评率", verified: "已验证", brandStore: "品牌店", official: "官方认证", star: "达人认证", top: "优质卖家", celebrity: "名人认证",
      orders: "我的订单", fav: "我的收藏", myWant: "求购管理", myService: "定制服务", brandAuth: "品牌店认证", settings: "设置", help: "帮助与反馈", agreement: "隐私与用户协议",
      sold: "已售", onSale: "在售", browse: "浏览", location: "位置", condition: "成色", ship: "邮寄", pickup: "本地自提",
      condNew: "全新", condLikeNew: "几乎全新", condLight: "轻微使用", condUsed: "明显使用",
      favorite: "收藏", wantIt: "我想要", buyNow: "立即购买", share: "分享", report: "举报", block: "拉黑",
      buyTitle: "确认订单", shipTo: "邮寄到家", pickupAt: "同城自提", confirmBuy: "提交订单并付款", orderPlaced: "已提交订单，资金进入托管",
      publish: "发布", sell: "卖闲置", wantPost: "发求购", servicePost: "发定制服务",
      formSell: "发布闲置", formWant: "发布求购", formService: "发布定制服务",
      title: "标题", desc: "描述", price: "价格（美元）", origPrice: "原价（可选）", cond: "成色", qty: "数量", way: "交易方式", loc: "所在位置",
      budgetLabel: "预算区间（美元）", need: "需求描述", expect: "期望到手时间", serviceDesc: "服务说明", duration: "工期",
      submit: "提交审核", submitted: "已提交，审核通过后自动上架", uploading: "最多 9 张图 / 1 个视频",
      chatInput: "输入消息…", quick1: "还在吗？", quick2: "最低多少？", quick3: "能包邮吗？",
      orderTabs: ["全部", "待发货", "待收货", "待评价"], shipBtn: "去发货", confirmBtn: "确认收货", reviewBtn: "去评价",
      reviewTitle: "评价本次交易", reviewSub: "给 TA 打个分，帮助更多人", submitReview: "提交评价", reviewDone: "评价成功，感谢你的反馈",
      settingsTitle: "设置", lang: "语言 / Language", langVal: "中文 · 人民币", currency: "货币跟随语言", currencySub: "中文显示人民币，英文显示美元",
      notifSound: "消息铃声", notifVibrate: "消息震动", notifSoundSub: "新消息播放提示音", notifVibrateSub: "新消息震动提醒",
      locPerm: "定位权限", locPermSub: "用于同城和附近商品", trackPerm: "活动追踪权限", trackPermSub: "广告与归因",
      pushPerm: "推送通知", pushPermSub: "聊天与交易状态提醒", permission: "权限与隐私",
      editProfile: "编辑资料", profileTitle: "个人资料", nickname: "昵称", bio: "个人简介", gender: "性别", save: "保存", saved: "资料已保存",
      male: "男", female: "女", secret: "保密", chooseAvatar: "选择头像",
      filterTitle: "筛选", priceRange: "价格区间", min: "最低", max: "最高", condPick: "成色", shipWay: "交易方式", brand: "品牌", apply: "应用筛选", reset: "重置",
      escrow: "担保交易", escrowSub: "确认收货后放款", inspect: "支持平台验货", autoConfirm: "10天自动确认", freeShip: "包邮",
      desc2: "商品描述", sellerInfo: "卖家信息", params: "商品参数", brand: "品牌", model: "型号", color: "颜色",
      welcomeTitle: "欢迎来到 Yardly", welcomeSub: "本地社区 · 二手闲置 · 求购与服务", start: "开始使用",
      permLocTitle: "允许 Yardly 使用你的位置？", permLocSub: "用于展示附近商品、本地自提和发布位置。",
      permPushTitle: "允许 Yardly 发送通知？", permPushSub: "新消息和订单状态会用铃声加震动提醒你。",
      permTrackTitle: "允许 Yardly 跟踪你的活动？", permTrackSub: "用于广告归因和个性化推荐，数据仅用于改善体验。",
      allowWhile: "使用App时允许", allowOnce: "仅本次允许", dontAllow: "不允许", allow: "允许", askNotTrack: "要求App不跟踪",
      orderNo: "订单号", paid: "已托管", shipped: "已发货", done: "已完成", waitShip: "待发货", waitRecv: "待收货", waitReview: "待评价",
      trackTitle: "物流轨迹", close: "关闭", trackingCarrier: "承运商",
      emptyResult: "没有符合条件的商品，试试放宽筛选"
    },
    en: {
      navHome: "Home", navCity: "Nearby", navPublish: "Sell", navWant: "Wanted", navMsg: "Chats", navMe: "Me", svc: "Service",
      search: "Search items, wants, services", forYou: "For you", wants: "Wanted picks", services: "Services & custom", searchHistory: "Search history", hotSearch: "Trending", imgSearch: "Image", voiceSearch: "Voice", searchResults: "Results", clear: "Clear", noResult: "No matching items",
      sortDefault: "Best", sortNew: "Newest", sortPriceAsc: "Price ↑", sortPriceDesc: "Price ↓", filter: "Filter",
      catAll: "All", catWatch: "Watches", catDigital: "Electronics", catSecond: "Pre-owned", catAnime: "Anime", catHandmade: "Handmade", catCollect: "Collectibles", catOther: "Other",
      localTitle: "Nearby finds", localSub: "Local pickup · meet safely", mapTip: "Turn on location to see nearby items and pickup spots",
      wantTitle: "Wanted", wantSub: "Post what you need, let sellers find you", budget: "Budget", urgent: "Urgent", replies: " offers", wantMe: "I want one",
      msgTitle: "Chats", sysNotice: "System notice",
      meTitle: "Me", credit: "Credit", goodRate: "Positive", verified: "Verified", brandStore: "Brand store", official: "Official", star: "Creator", top: "Top seller", celebrity: "Celebrity",
      orders: "My orders", fav: "Favorites", myWant: "My wants", myService: "My services", brandAuth: "Brand store", settings: "Settings", help: "Help & feedback", agreement: "Privacy & terms",
      sold: "Sold", onSale: "Active", browse: "Views", location: "Location", condition: "Condition", ship: "Ship", pickup: "Pickup",
      condNew: "New", condLikeNew: "Like new", condLight: "Lightly used", condUsed: "Used",
      favorite: "Save", wantIt: "I want it", buyNow: "Buy now", share: "Share", report: "Report", block: "Block",
      buyTitle: "Confirm order", shipTo: "Ship to me", pickupAt: "Local pickup", confirmBuy: "Place order & pay", orderPlaced: "Order placed, funds held in escrow",
      publish: "Publish", sell: "Sell an item", wantPost: "Post a want", servicePost: "Offer a service",
      formSell: "Sell an item", formWant: "Post a want", formService: "Offer a service",
      title: "Title", desc: "Description", price: "Price (USD)", origPrice: "Original price (optional)", cond: "Condition", qty: "Quantity", way: "Delivery", loc: "Location",
      budgetLabel: "Budget range (USD)", need: "What do you need", expect: "Needed by", serviceDesc: "Service details", duration: "Turnaround",
      submit: "Submit for review", submitted: "Submitted, will go live after review", uploading: "Up to 9 photos / 1 video",
      chatInput: "Type a message…", quick1: "Still available?", quick2: "Best price?", quick3: "Free shipping?",
      orderTabs: ["All", "To ship", "To receive", "To review"], shipBtn: "Ship", confirmBtn: "Confirm", reviewBtn: "Review",
      reviewTitle: "Rate this order", reviewSub: "Rate the other party to help the community", submitReview: "Submit review", reviewDone: "Thanks for your review",
      settingsTitle: "Settings", lang: "Language", langVal: "English · USD", currency: "Currency follows language", currencySub: "Chinese shows CNY, English shows USD",
      notifSound: "Message sound", notifVibrate: "Message vibration", notifSoundSub: "Play a sound for new messages", notifVibrateSub: "Vibrate for new messages",
      locPerm: "Location", locPermSub: "Used for nearby items", trackPerm: "Tracking", trackPermSub: "Ads & attribution",
      pushPerm: "Notifications", pushPermSub: "Chat and order alerts", permission: "Permissions & privacy",
      editProfile: "Edit profile", profileTitle: "Profile", nickname: "Nickname", bio: "Bio", gender: "Gender", save: "Save", saved: "Profile saved",
      male: "Male", female: "Female", secret: "Private", chooseAvatar: "Choose avatar",
      filterTitle: "Filter", priceRange: "Price range", min: "Min", max: "Max", condPick: "Condition", shipWay: "Delivery", brand: "Brand", apply: "Apply", reset: "Reset",
      escrow: "Escrow", escrowSub: "Funds released after confirmation", inspect: "Inspection available", autoConfirm: "Auto-confirm in 10 days", freeShip: "Free shipping",
      desc2: "Description", sellerInfo: "Seller", params: "Details", brand: "Brand", model: "Model", color: "Color",
      welcomeTitle: "Welcome to Yardly", welcomeSub: "Local community · resale · wants & services", start: "Get started",
      permLocTitle: "Allow Yardly to use your location?", permLocSub: "Used to show nearby items, local pickup and your listing location.",
      permPushTitle: "Allow Yardly to send notifications?", permPushSub: "New messages and order updates will ring and vibrate.",
      permTrackTitle: "Allow Yardly to track your activity?", permTrackSub: "Used for ad attribution and personalization.",
      allowWhile: "Allow While Using App", allowOnce: "Allow Once", dontAllow: "Don't Allow", allow: "Allow", askNotTrack: "Ask App Not to Track",
      orderNo: "Order", paid: "Escrowed", shipped: "Shipped", done: "Completed", waitShip: "To ship", waitRecv: "To receive", waitReview: "To review",
      trackTitle: "Tracking", close: "Close", trackingCarrier: "Carrier",
      emptyResult: "No matching items, try relaxing filters"
    }
  };

  const ITEMS = [
    { id: 1, type: "goods", cat: "watch", emoji: "⌚", bg: "linear-gradient(135deg,#37D3E8,#1478C9)", title_zh: "男士机械腕表 蓝盘钢带 轻微使用", title_en: "Men's automatic watch, blue dial, steel band", desc_zh: "自用一年，走时正常，表带轻微佩戴痕迹，盒证齐全，支持专柜验货后自提。", desc_en: "Owned for a year, keeps great time, light wear on the band. Full box and papers. In-person pickup after inspection.", price: 3200, orig: 4800, cond: 3, loc_zh: "San Francisco, CA", loc_en: "San Francisco, CA", dist: "2.4 km", browse: 1286, tags_zh: ["机械表", "蓝盘", "盒证齐全"], tags_en: ["Automatic", "Blue dial", "Full set"], seller: { name: "Leo", emoji: "🦁", color: "#35B8D6", verified: true, brand: true, score: 4.9, sold: 36 } },
    { id: 2, type: "goods", cat: "digital", emoji: "📱", bg: "linear-gradient(135deg,#63C9E8,#1B8ED0)", title_zh: "旗舰智能手机 256G 深空黑", title_en: "Flagship smartphone 256GB, midnight black", desc_zh: "九成新，屏幕无划痕，电池健康 92%，原装充电器，支持同城自提或包邮。", desc_en: "Like new, no scratches, 92% battery health, original charger. Pickup or free shipping.", price: 720, orig: 1099, cond: 2, loc_zh: "Los Angeles, CA", loc_en: "Los Angeles, CA", dist: "12 km", browse: 3412, tags_zh: ["256G", "电池92%", "原装配件"], tags_en: ["256GB", "92% battery", "Original kit"], seller: { name: "Mia", emoji: "🐱", color: "#7A9BE0", verified: true, brand: false, score: 4.8, sold: 12 } },
    { id: 3, type: "goods", cat: "second", emoji: "📷", bg: "linear-gradient(135deg,#7ED6E5,#2AA0D6)", title_zh: "复古胶片相机 带原装皮套", title_en: "Vintage film camera with leather case", desc_zh: "功能正常，快门清脆，镜头通透无霉，适合入门和收藏，可走验货服务。", desc_en: "Fully working, crisp shutter, clean lens. Great for beginners or collectors. Inspection available.", price: 180, orig: 320, cond: 3, loc_zh: "New York, NY", loc_en: "New York, NY", dist: "5 km", browse: 866, tags_zh: ["胶片机", "镜头无霉", "收藏级"], tags_en: ["Film", "Clean lens", "Collector"], seller: { name: "Sam", emoji: "🐻", color: "#58B7A6", verified: true, brand: false, score: 4.7, sold: 9 } },
    { id: 4, type: "goods", cat: "digital", emoji: "🎮", bg: "linear-gradient(135deg,#5AC8E8,#1676C9)", title_zh: "游戏主机 1TB 双手柄套装", title_en: "Gaming console 1TB with two controllers", desc_zh: "重度游戏后闲置，主机和手柄均正常，带三张实体游戏，本地自提优先。", desc_en: "Barely used, console and controllers work great, includes three physical games. Local pickup preferred.", price: 420, orig: 650, cond: 2, loc_zh: "Seattle, WA", loc_en: "Seattle, WA", dist: "8 km", browse: 2204, tags_zh: ["1TB", "双手柄", "带游戏"], tags_en: ["1TB", "Two pads", "With games"], seller: { name: "Ava", emoji: "🦊", color: "#E08A9E", verified: true, brand: false, score: 4.9, sold: 21 } },
    { id: 5, type: "want", cat: "watch", emoji: "🔍", bg: "linear-gradient(135deg,#EAFBFF,#BFEAF7)", title_zh: "收一块 42mm 机械表，预算内都可聊", title_en: "Looking for a 42mm automatic watch, flexible budget", desc_zh: "想要蓝盘或黑盘，成色好一点，支持自提或走验货，有合适的带图报价。", desc_en: "Blue or black dial, good condition. Pickup or inspection service. Send offers with photos.", budget: [1500, 3500], urgent: true, replies: 6, loc_zh: "San Francisco, CA", loc_en: "San Francisco, CA", browse: 534, tags_zh: ["机械表", "42mm", "可验货"], tags_en: ["Automatic", "42mm", "Inspectable"], seller: { name: "Ethan", emoji: "🐶", color: "#E0A35A", verified: true, brand: false, score: 4.6, sold: 3 } },
    { id: 6, type: "want", cat: "digital", emoji: "🖥️", bg: "linear-gradient(135deg,#EAFBFF,#BFEAF7)", title_zh: "求一个 27 寸 2K 显示器", title_en: "Looking for a 27\" 2K monitor", desc_zh: "要求无坏点、接口正常，最好能本地自提，预算 120 美元以内。", desc_en: "No dead pixels, working ports. Local pickup preferred, under $120.", budget: [80, 120], urgent: false, replies: 3, loc_zh: "San Jose, CA", loc_en: "San Jose, CA", browse: 312, tags_zh: ["27寸", "2K", "无坏点"], tags_en: ["27\"", "2K", "No dead pixels"], seller: { name: "Ethan", emoji: "🐶", color: "#E0A35A", verified: true, brand: false, score: 4.6, sold: 3 } },
    { id: 7, type: "service", cat: "handmade", emoji: "🎭", bg: "linear-gradient(135deg,#C7F0F8,#48B8D8)", title_zh: "COS 道具与盔甲定制 全手工", title_en: "Handmade cosplay props & armor commission", desc_zh: "接武器、盔甲、饰品定制，可来图估价，工期 2–4 周，支持进度照片。", desc_en: "Weapons, armor and props. Quote by reference. 2–4 week turnaround with progress photos.", price: 150, cond: 1, loc_zh: "Online", loc_en: "Online", browse: 942, tags_zh: ["全手工", "来图定制", "进度可查"], tags_en: ["Handmade", "Custom", "Progress updates"], seller: { name: "Kiki", emoji: "🎀", color: "#D98AB4", verified: true, brand: false, score: 5.0, sold: 68 } },
    { id: 8, type: "service", cat: "handmade", emoji: "👜", bg: "linear-gradient(135deg,#C7F0F8,#48B8D8)", title_zh: "手工皮具修复与保养", title_en: "Handmade leather repair & care", desc_zh: "皮包、皮带、表带修复上色，先看图估价，工期约一周。", desc_en: "Bags, belts and straps repair & recoloring. Quote by photo, about one week.", price: 60, cond: 1, loc_zh: "Chicago, IL", loc_en: "Chicago, IL", browse: 410, tags_zh: ["皮具", "修复上色", "先图估价"], tags_en: ["Leather", "Repair", "Quote by photo"], seller: { name: "Owen", emoji: "🦉", color: "#5B9BD5", verified: true, brand: false, score: 4.8, sold: 15 } },
    { id: 9, type: "goods", cat: "anime", emoji: "🧸", bg: "linear-gradient(135deg,#8FDCF0,#2D9BD2)", title_zh: "限定手办 全新未拆", title_en: "Limited figure, brand new sealed", desc_zh: "官方正品，全新未拆，原盒保存，可提供购买凭证。", desc_en: "Official, brand new sealed, original box, proof of purchase available.", price: 260, orig: 320, cond: 1, loc_zh: "Boston, MA", loc_en: "Boston, MA", dist: "3 km", browse: 1560, tags_zh: ["全新未拆", "官方正品", "原盒"], tags_en: ["Sealed", "Official", "Original box"], seller: { name: "Yuna", emoji: "🐰", color: "#D8A0E0", verified: true, brand: false, score: 4.9, sold: 44 } },
    { id: 10, type: "goods", cat: "second", emoji: "🚲", bg: "linear-gradient(135deg,#67CBE8,#1680C9)", title_zh: "折叠自行车 九成新 通勤首选", title_en: "Folding bike, 90% new, great for commute", desc_zh: "骑行不到三个月，刹车和变速正常，支持本地自提试骑。", desc_en: "Ridden under three months, brakes and gears work well. Local pickup and test ride.", price: 190, orig: 360, cond: 2, loc_zh: "Portland, OR", loc_en: "Portland, OR", dist: "6 km", browse: 788, tags_zh: ["九成新", "可试骑", "通勤"], tags_en: ["90% new", "Test ride", "Commute"], seller: { name: "Noah", emoji: "🐨", color: "#58B7A6", verified: true, brand: false, score: 4.7, sold: 8 } },
    { id: 11, type: "goods", cat: "second", emoji: "🎧", bg: "linear-gradient(135deg,#54C8E6,#1478C9)", title_zh: "头戴式降噪耳机 几乎全新", title_en: "Over-ear noise cancelling headphones, like new", desc_zh: "用过几次，无划痕，降噪正常，附原装收纳盒，可包邮。", desc_en: "Used a few times, no scratches, ANC works great, original case included, free shipping.", price: 210, orig: 349, cond: 2, loc_zh: "Austin, TX", loc_en: "Austin, TX", dist: "4 km", browse: 1102, tags_zh: ["降噪", "几乎全新", "原装收纳"], tags_en: ["ANC", "Like new", "Original case"], seller: { name: "Lily", emoji: "🐼", color: "#6BB7E0", verified: true, brand: false, score: 4.8, sold: 19 } },
    { id: 12, type: "goods", cat: "watch", emoji: "🕰️", bg: "linear-gradient(135deg,#3DC9E2,#1478C9)", title_zh: "石英正装腕表 钢带 成色好", title_en: "Quartz dress watch, steel band, good condition", desc_zh: "表盘无划痕，换过新电池，适合日常通勤和正装，支持验货。", desc_en: "No dial scratches, new battery, great for work and formal wear. Inspection available.", price: 130, orig: 280, cond: 2, loc_zh: "San Diego, CA", loc_en: "San Diego, CA", dist: "9 km", browse: 640, tags_zh: ["石英", "正装", "换新电池"], tags_en: ["Quartz", "Dress", "New battery"], seller: { name: "Milo", emoji: "🐺", color: "#4A9BD0", verified: true, brand: false, score: 4.7, sold: 27 } },
    { id: 13, type: "want", cat: "anime", emoji: "💫", bg: "linear-gradient(135deg,#EAFBFF,#BFEAF7)", title_zh: "求一套初版漫画 全套优先", title_en: "Looking for a first-edition manga set, full set preferred", desc_zh: "成色要求书脊无折、无明显黄斑，可接受正常阅读痕迹，带价来。", desc_en: "Spines without creases, no heavy yellowing. Normal reading wear is fine. Send offers.", budget: [60, 160], urgent: false, replies: 9, loc_zh: "Online", loc_en: "Online", browse: 421, tags_zh: ["初版", "全套优先", "可阅读痕迹"], tags_en: ["1st ed.", "Full set", "Light wear"], seller: { name: "Rin", emoji: "🐱", color: "#D98AB4", verified: true, brand: false, score: 4.9, sold: 5 } },
    { id: 14, type: "service", cat: "handmade", emoji: "🧵", bg: "linear-gradient(135deg,#C7F0F8,#48B8D8)", title_zh: "手工娃衣与配饰定制", title_en: "Handmade doll clothes & accessories", desc_zh: "按尺寸和风格定制娃衣，工期 1–2 周，可先沟通设计稿。", desc_en: "Custom doll clothes by size and style, 1–2 week turnaround, design discussion first.", price: 80, cond: 1, loc_zh: "Online", loc_en: "Online", browse: 288, tags_zh: ["定制", "工期短", "先出设计"], tags_en: ["Custom", "Quick", "Design first"], seller: { name: "Nana", emoji: "🌸", color: "#E0A0C0", verified: true, brand: false, score: 5.0, sold: 33 } }
  ];

  const BRAND_MAP = { 1: "Rolex", 2: "Apple", 3: "Canon", 4: "Sony", 9: "Funko", 10: "Trek", 11: "Sony", 12: "Seiko" };
  const CATEGORIES = [
    { v: "phone", emoji: "📱", zh: "手机", en: "Phones", subs: ["苹果", "华为", "小米", "三星", "OPPO", "vivo"] },
    { v: "digital", emoji: "📷", zh: "数码", en: "Digital", subs: ["相机", "耳机", "平板", "智能穿戴", "无人机"] },
    { v: "computer", emoji: "💻", zh: "电脑办公", en: "Computers", subs: ["笔记本", "台式机", "显示器", "键鼠", "打印机"] },
    { v: "appliance", emoji: "🧊", zh: "家用电器", en: "Appliances", subs: ["冰箱", "洗衣机", "空调", "厨房小电"] },
    { v: "furniture", emoji: "🛋️", zh: "家具家居", en: "Furniture", subs: ["床", "沙发", "桌椅", "收纳", "灯具"] },
    { v: "clothing", emoji: "👕", zh: "服装", en: "Clothing", subs: ["男装", "女装", "童装"] },
    { v: "shoes", emoji: "👟", zh: "鞋靴", en: "Shoes", subs: ["运动鞋", "皮鞋", "靴子", "拖鞋"] },
    { v: "bags", emoji: "👜", zh: "箱包配饰", en: "Bags", subs: ["包", "钱包", "手表", "珠宝", "眼镜"] },
    { v: "beauty", emoji: "💄", zh: "美妆个护", en: "Beauty", subs: ["护肤", "彩妆", "香水", "美容仪"] },
    { v: "baby", emoji: "🍼", zh: "母婴", en: "Baby", subs: ["婴儿用品", "玩具", "童车", "孕产"] },
    { v: "toy", emoji: "🧸", zh: "玩具乐器", en: "Toys & music", subs: ["积木", "模型", "乐器", "毛绒"] },
    { v: "pet", emoji: "🐶", zh: "宠物用品", en: "Pet", subs: ["狗", "猫", "水族", "小宠"] },
    { v: "sports", emoji: "🏀", zh: "运动户外", en: "Sports", subs: ["健身", "骑行", "露营", "球类"] },
    { v: "car", emoji: "🚗", zh: "汽车用品", en: "Auto", subs: ["车品", "轮胎", "车载电子", "摩托"] },
    { v: "books", emoji: "📚", zh: "图书音像", en: "Books", subs: ["图书", "教材", "音像"] },
    { v: "game", emoji: "🎮", zh: "游戏", en: "Gaming", subs: ["主机", "掌机", "卡带", "账号"] },
    { v: "anime", emoji: "🎌", zh: "动漫周边", en: "Anime", subs: ["手办", "模型", "周边", "同人"] },
    { v: "collect", emoji: "🪙", zh: "收藏品", en: "Collectibles", subs: ["钱币", "邮票", "球星卡", "黑胶", "徽章"] },
    { v: "ticket", emoji: "🎫", zh: "票务", en: "Tickets", subs: ["演出票", "电影票", "优惠券"] },
    { v: "service", emoji: "🛠️", zh: "服务技能", en: "Services", subs: ["维修", "设计", "跑腿", "摄影", "定制"] },
    { v: "other", emoji: "📦", zh: "其他", en: "Other", subs: ["暂无法归类"] }
  ];
  const GOOFISH_CATS = [
    { v: "phone", emoji: "📱", zh: "手机数码", en: "Phones & digital", subs: ["苹果手机", "三星手机", "华为手机", "小米手机", "OPPO手机", "vivo手机", "笔记本电脑", "平板电脑", "蓝牙耳机", "智能手表", "单反相机", "ccd", "显示器", "键盘鼠标"] },
    { v: "fashion", emoji: "👗", zh: "服饰箱包", en: "Fashion & bags", subs: ["女装", "男装", "运动鞋", "包", "手表", "珠宝首饰"] },
    { v: "skill", emoji: "🛠️", zh: "技能卡券", en: "Skills & tickets", subs: ["本地服务", "线上服务", "摄影", "设计", "跑腿", "演出票", "优惠券", "潮玩"] },
    { v: "baby", emoji: "🍼", zh: "母婴美妆", en: "Baby & beauty", subs: ["婴儿用品", "玩具", "童车", "护肤", "彩妆", "香水"] },
    { v: "home", emoji: "🛋️", zh: "家具家电", en: "Home & appliance", subs: ["床", "沙发", "冰箱", "洗衣机", "空调", "厨房小电", "灯具"] },
    { v: "wenwan", emoji: "📿", zh: "文玩珠宝", en: "Collectibles & jewelry", subs: ["文玩", "邮票", "钱币", "珠宝", "礼品", "紫砂壶"] },
    { v: "food", emoji: "🍫", zh: "食品宠物", en: "Food & pets", subs: ["食品", "宠物用品", "花卉"] },
    { v: "book", emoji: "📚", zh: "图书游戏", en: "Books & games", subs: ["图书", "教材", "游戏主机", "卡带", "音像"] },
    { v: "car", emoji: "🚗", zh: "汽车租房", en: "Auto & rental", subs: ["汽车用品", "电动车", "摩托车", "租房"] },
    { v: "industry", emoji: "🏭", zh: "五金设备", en: "Industrial", subs: ["五金", "设备", "农牧"] }
  ];

  const ITEM_FLAGS = {
    1: { inspect: true, freeShip: false },
    2: { inspect: false, freeShip: true },
    3: { inspect: true, freeShip: false },
    4: { inspect: false, freeShip: true },
    9: { inspect: false, freeShip: true },
    11: { inspect: false, freeShip: true },
    12: { inspect: true, freeShip: false },
    15: { inspect: true, freeShip: true },
    17: { inspect: true, freeShip: false }
  };
  const SELLER_BADGES = {
    Leo: ["official"],
    Kiki: ["star"],
    Mia: ["top"],
    Yuna: ["official", "star"],
    Ava: ["top"]
  };
  ITEMS.push(
    { id: 15, type: "goods", cat: "collect", subcat: "coin", emoji: "🪙", bg: "linear-gradient(135deg,#9BE0EE,#2D9BD2)", title_zh: "美国银币套装 含原装证书", title_en: "US silver coin set with original certificate", desc_zh: "收藏级银币一套，品相完好，含原装证书和收藏盒，支持验货。", desc_en: "Collector-grade silver coin set, great condition, original certificate and case. Inspection available.", price: 120, orig: 180, cond: 1, brand: "US Mint", loc_zh: "Denver, CO", loc_en: "Denver, CO", dist: "2 km", browse: 740, tags_zh: ["银币", "带证书", "收藏级"], tags_en: ["Silver", "Certified", "Collector"], seller: { name: "Cole", emoji: "🦅", color: "#5B9BD5", verified: true, brand: false, score: 4.8, sold: 13 } },
    { id: 16, type: "goods", cat: "collect", subcat: "vinyl", emoji: "📀", bg: "linear-gradient(135deg,#8BD8E8,#238FC8)", title_zh: "黑胶唱片 经典摇滚 首版", title_en: "Classic rock vinyl, first pressing", desc_zh: "首版黑胶，盘面无明显划痕，封套保存良好，可约同城试听。", desc_en: "First pressing, clean vinyl, sleeve in good shape. Local listening available.", price: 85, orig: 120, cond: 3, brand: "Columbia", loc_zh: "Nashville, TN", loc_en: "Nashville, TN", dist: "4 km", browse: 520, tags_zh: ["黑胶", "首版", "可试听"], tags_en: ["Vinyl", "1st press", "Audition"], seller: { name: "Jade", emoji: "🎸", color: "#E08A9E", verified: true, brand: false, score: 4.9, sold: 22 } },
    { id: 17, type: "goods", cat: "collect", subcat: "card", emoji: "⚾", bg: "linear-gradient(135deg,#9BE0EE,#2D9BD2)", title_zh: "球星卡 限量签名卡", title_en: "Limited signed sports card", desc_zh: "限量签名球星卡，已评级，带防伪壳，支持当面验卡。", desc_en: "Limited signed card, graded, with protective case. In-person check available.", price: 230, orig: 320, cond: 1, brand: "Topps", loc_zh: "Chicago, IL", loc_en: "Chicago, IL", dist: "5 km", browse: 980, tags_zh: ["限量", "签名", "已评级"], tags_en: ["Limited", "Signed", "Graded"], seller: { name: "Kai", emoji: "🏀", color: "#E0A35A", verified: true, brand: false, score: 4.7, sold: 9 } },
    { id: 18, type: "goods", cat: "collect", subcat: "pin", emoji: "🧿", bg: "linear-gradient(135deg,#8BD8E8,#238FC8)", title_zh: "复古搪瓷徽章收藏 一组12枚", title_en: "Vintage enamel pins, set of 12", desc_zh: "复古搪瓷徽章一组 12 枚，无重复，成色自然，适合收藏和搭配。", desc_en: "Set of 12 vintage enamel pins, no duplicates, natural wear, great for collecting.", price: 45, cond: 2, loc_zh: "Portland, OR", loc_en: "Portland, OR", dist: "3 km", browse: 310, tags_zh: ["复古", "一组12枚", "无重复"], tags_en: ["Vintage", "Set of 12", "No dupes"], seller: { name: "Ivy", emoji: "🍀", color: "#58B7A6", verified: true, brand: false, score: 4.8, sold: 6 } },
    { id: 19, type: "goods", cat: "collect", subcat: "stamp", emoji: "📮", bg: "linear-gradient(135deg,#9BE0EE,#2D9BD2)", title_zh: "老邮票合集 含稀有票", title_en: "Vintage stamp collection with rare pieces", desc_zh: "老邮票一册，含几枚稀有票，品相良好，附透明护邮袋。", desc_en: "Vintage stamp album with a few rare pieces, good condition, protective sleeves included.", price: 95, orig: 150, cond: 3, loc_zh: "Philadelphia, PA", loc_en: "Philadelphia, PA", dist: "4 km", browse: 410, tags_zh: ["老邮票", "含稀有票", "带护邮袋"], tags_en: ["Vintage", "Rare", "Sleeved"], seller: { name: "Otis", emoji: "🕊️", color: "#5B9BD5", verified: true, brand: false, score: 4.8, sold: 7 } },
    { id: 20, type: "goods", cat: "collect", subcat: "toy", emoji: "🤖", bg: "linear-gradient(135deg,#8BD8E8,#238FC8)", title_zh: "复古铁皮机器人 可动", title_en: "Vintage tin robot, wind-up", desc_zh: "复古铁皮发条机器人，关节可动，有轻微岁月痕迹，收藏摆件。", desc_en: "Vintage wind-up tin robot, movable joints, light age wear, display piece.", price: 140, orig: 220, cond: 3, loc_zh: "Detroit, MI", loc_en: "Detroit, MI", dist: "6 km", browse: 560, tags_zh: ["铁皮", "发条", "可动"], tags_en: ["Tin", "Wind-up", "Movable"], seller: { name: "Rex", emoji: "🤖", color: "#E0A35A", verified: true, brand: false, score: 4.7, sold: 11 } }
  );

  ITEMS.push(
    { id: 21, type: "goods", cat: "game", virtual: true, emoji: "🎮", bg: "linear-gradient(135deg,#6FC9E8,#1570C9)", title_zh: "游戏账号 全角色 可改绑", title_en: "Game account, all characters, rebindable", desc_zh: "虚拟商品，发货方式为账号交接，支持平台担保和改绑验证。", desc_en: "Virtual item, delivered by account handover, escrow and rebind supported.", price: 90, orig: 160, cond: 1, loc_zh: "Online", loc_en: "Online", browse: 1530, tags_zh: ["虚拟商品", "可改绑", "平台担保"], tags_en: ["Virtual", "Rebindable", "Escrow"], seller: { name: "Nero", emoji: "🎮", color: "#5B9BD5", verified: true, brand: false, score: 4.8, sold: 31 } },
    { id: 22, type: "goods", cat: "ticket", virtual: true, emoji: "🎁", bg: "linear-gradient(135deg,#6FC9E8,#1570C9)", title_zh: "电子礼品卡 面值100美元", title_en: "$100 e-gift card", desc_zh: "虚拟商品，卡密发货，支持验卡，秒发。", desc_en: "Virtual item, code delivery, verifiable, instant.", price: 88, orig: 100, cond: 1, loc_zh: "Online", loc_en: "Online", browse: 890, tags_zh: ["虚拟商品", "卡密", "秒发"], tags_en: ["Virtual", "Code", "Instant"], seller: { name: "Tia", emoji: "🎁", color: "#E08A9E", verified: true, brand: false, score: 4.9, sold: 56 } },
    { id: 23, type: "service", cat: "service", svcType: "local", emoji: "🔧", bg: "linear-gradient(135deg,#C7F0F8,#48B8D8)", title_zh: "同城上门维修 家电家具", title_en: "Local repair service, appliances & furniture", desc_zh: "本地服务，上门维修，按件报价，支持平台担保。", desc_en: "Local service, on-site repair, quote by item, escrow supported.", price: 40, cond: 1, loc_zh: "San Francisco, CA", loc_en: "San Francisco, CA", browse: 420, tags_zh: ["本地服务", "上门", "按件报价"], tags_en: ["Local", "On-site", "Per item"], seller: { name: "Otis", emoji: "🔧", color: "#58B7A6", verified: true, brand: false, score: 4.7, sold: 18 } },
    { id: 24, type: "service", cat: "service", svcType: "online", emoji: "🎨", bg: "linear-gradient(135deg,#C7F0F8,#48B8D8)", title_zh: "Logo 与海报设计 线上服务", title_en: "Logo & poster design, online", desc_zh: "线上服务，远程交付，提供 2 版初稿，按项目报价。", desc_en: "Online service, remote delivery, two drafts, per-project quote.", price: 120, cond: 1, loc_zh: "Online", loc_en: "Online", browse: 680, tags_zh: ["线上服务", "远程交付", "出稿快"], tags_en: ["Online", "Remote", "Fast"], seller: { name: "Iris", emoji: "🎨", color: "#D98AB4", verified: true, brand: false, score: 5.0, sold: 42 } },
    { id: 25, type: "service", cat: "service", svcType: "local", emoji: "🛵", bg: "linear-gradient(135deg,#C7F0F8,#48B8D8)", title_zh: "同城跑腿代办", title_en: "Local errand service", desc_zh: "本地服务，代取、代送、代排队，按距离和时间计价。", desc_en: "Local service, pickup, delivery, queuing, priced by distance and time.", price: 25, cond: 1, loc_zh: "Los Angeles, CA", loc_en: "Los Angeles, CA", browse: 360, tags_zh: ["本地服务", "代取代送", "按距离计价"], tags_en: ["Local", "Errand", "By distance"], seller: { name: "Moe", emoji: "🛵", color: "#E0A35A", verified: true, brand: false, score: 4.8, sold: 23 } },
    { id: 26, type: "service", cat: "service", svcType: "online", emoji: "🌐", bg: "linear-gradient(135deg,#C7F0F8,#48B8D8)", title_zh: "中英翻译与润色", title_en: "Chinese-English translation & editing", desc_zh: "线上服务，文档、简历、论文翻译润色，按时交付。", desc_en: "Online service, documents, resumes, essays, on-time delivery.", price: 35, cond: 1, loc_zh: "Online", loc_en: "Online", browse: 510, tags_zh: ["线上服务", "翻译润色", "按时交付"], tags_en: ["Online", "Translation", "On-time"], seller: { name: "Lin", emoji: "🌐", color: "#5B9BD5", verified: true, brand: false, score: 4.9, sold: 37 } }
  );

  const CONVS = [
    { id: 1, name: "Leo", emoji: "🦁", color: "#35B8D6", itemId: 1, unread: 2, time: "10:24", last_zh: "可以，我周末有空，自提点见", last_en: "Sure, free this weekend, see you at the pickup spot" },
    { id: 2, name: "Mia", emoji: "🐱", color: "#7A9BE0", itemId: 2, unread: 0, time: "09:02", last_zh: "已发货，注意查收", last_en: "Shipped, please check tracking" },
    { id: 3, name: "Sam", emoji: "🐻", color: "#58B7A6", itemId: 3, unread: 1, time: "昨天", last_zh: "镜头没有霉点，可以小刀", last_en: "No fungus on the lens, open to offers" }
  ];

  const state = {
    lang: "zh",
    tab: "home",
    view: "main",
    itemId: null,
    convId: null,
    query: "",
    history: [],
    following: false,
    onboarded: false,
    permStep: 0,
    perms: { loc: "", push: "", track: "" },
    profile: { name: "Alex Chen", avatar: "😎", bio_zh: "喜欢手表和胶片相机，同城自提优先。", bio_en: "Into watches and film cameras. Local pickup preferred.", gender: "secret", loc_zh: "San Francisco, CA", loc_en: "San Francisco, CA" },
    homeFilter: { cat: "all", min: "", max: "", conds: [], ship: "all", brand: "all", freeShip: false, inspect: false, credit: "all", region: "all", sort: "default" },
    wantFilter: { cat: "all" },
    collectFilter: "all",
    catGroup: 0,
    orders: [
      { id: "YD20261231001", itemId: 2, status: "waitShip", time: "今天 09:12" },
      { id: "YD20261230004", itemId: 4, status: "waitRecv", time: "12-30 18:40" },
      { id: "YD20261228009", itemId: 10, status: "waitReview", time: "12-28 11:03" }
    ],
    notifSound: true,
    notifVibrate: true
  };

  const $ = (s) => document.querySelector(s);
  const t = (k) => I18N[state.lang][k] || k;

  function price(v, opts) {
    const withCur = opts && opts.withCur !== false;
    if (state.lang === "zh") {
      const rmb = Math.round(v * RATE);
      return withCur ? `¥${rmb.toLocaleString("zh-CN")}` : `${rmb.toLocaleString("zh-CN")}`;
    }
    return withCur ? `$${v.toLocaleString("en-US")}` : `${v.toLocaleString("en-US")}`;
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  function avatarHtml(av) {
    if (av && String(av).startsWith("data:")) return `<img src="${av}" style="width:100%;height:100%;border-radius:50%;object-fit:cover">`;
    return av;
  }

  function itemById(id) { return ITEMS.find((i) => i.id === id); }
  function convById(id) { return CONVS.find((c) => c.id === id); }

  function badgeHtml(item) {
    if (item.type === "want") return `<span class="badge want">${t("navWant")}</span>`;
    if (item.virtual) return `<span class="badge trust" style="background:#F0F0FF;color:#6C5BD6">🌐 ${state.lang === "zh" ? "虚拟商品" : "Virtual"}</span>`;
    if (item.type === "service") return `<span class="badge brand">${item.svcType === "local" ? (state.lang === "zh" ? "📍 本地服务" : "📍 Local") : (state.lang === "zh" ? "💻 线上服务" : "💻 Online")}</span>`;
    return "";
  }

  function sellerBadges(s) {
    let h = "";
    if (s.brand) h += `<span class="badge brand">🏷 ${t("brandStore")}</span>`;
    if (s.verified) h += `<span class="badge verified">✓ ${t("verified")}</span>`;
    const extra = SELLER_BADGES[s.name] || [];
    if (extra.includes("official")) h += `<span class="badge trust" style="background:#EEF7FF;color:#1478C9">🏛 ${t("official")}</span>`;
    if (extra.includes("star")) h += `<span class="badge trust" style="background:#FFF3F8;color:#D65B8A">⭐ ${t("star")}</span>`;
    if (extra.includes("top")) h += `<span class="badge trust" style="background:#FFF8E8;color:#C8881A">🏆 ${t("top")}</span>`;
    return h;
  }

  function brandList() {
    const west = [
      { v: "all", n: state.lang === "zh" ? "全部" : "All" },
      { v: "Apple", n: "Apple" },
      { v: "Samsung", n: "Samsung" },
      { v: "Sony", n: state.lang === "zh" ? "索尼" : "Sony" },
      { v: "Canon", n: state.lang === "zh" ? "佳能" : "Canon" },
      { v: "Rolex", n: state.lang === "zh" ? "劳力士" : "Rolex" },
      { v: "Omega", n: state.lang === "zh" ? "欧米茄" : "Omega" },
      { v: "Seiko", n: state.lang === "zh" ? "精工" : "Seiko" },
      { v: "Casio", n: state.lang === "zh" ? "卡西欧" : "Casio" },
      { v: "Dyson", n: state.lang === "zh" ? "戴森" : "Dyson" },
      { v: "Lego", n: state.lang === "zh" ? "乐高" : "Lego" },
      { v: "Funko", n: "Funko" },
      { v: "Nintendo", n: state.lang === "zh" ? "任天堂" : "Nintendo" },
      { v: "Topps", n: "Topps" },
      { v: "US Mint", n: state.lang === "zh" ? "美国铸币" : "US Mint" }
    ];
    if (state.lang === "zh") {
      return west.concat([{ v: "华为", n: "华为" }, { v: "小米", n: "小米" }, { v: "OPPO", n: "OPPO" }, { v: "vivo", n: "vivo" }]);
    }
    return west;
  }

  function collectSubs() {
    return [
      { v: "all", n: t("catAll") },
      { v: "coin", n: state.lang === "zh" ? "钱币" : "Coins" },
      { v: "stamp", n: state.lang === "zh" ? "邮票" : "Stamps" },
      { v: "card", n: state.lang === "zh" ? "球星卡" : "Cards" },
      { v: "vinyl", n: state.lang === "zh" ? "黑胶" : "Vinyl" },
      { v: "toy", n: state.lang === "zh" ? "复古玩具" : "Toys" },
      { v: "pin", n: state.lang === "zh" ? "徽章" : "Pins" }
    ];
  }

  function tags(item) {
    const arr = state.lang === "zh" ? item.tags_zh : item.tags_en;
    if (!arr) return "";
    return arr.map((x) => `<span>${esc(x)}</span>`).join("");
  }

  function wantMeta(item) {
    const r = item.replies || 0;
    return `${item.urgent ? `<span class="badge want" style="background:#FFF0F0;color:#E4576C">⚡ ${t("urgent")}</span>` : ""}<span style="color:var(--ink-2)">${r} ${t("replies")}</span>`;
  }

  function itemCard(item) {
    const title = state.lang === "zh" ? item.title_zh : item.title_en;
    const cls = item.type === "want" ? "item-card want-card" : "item-card";
    const wants = item.wants || Math.max(1, Math.round(item.browse / 20));
    const credit = item.seller.score >= 4.8 ? (state.lang === "zh" ? "卖家信用极好" : "Great credit") : (state.lang === "zh" ? "卖家信用优秀" : "Good credit");
    const mask = item.seller.name[0] + "***" + item.seller.name.slice(-1);
    const priceLine = item.type === "want"
      ? `${t("budget")} ${price(item.budget[0], { withCur: false })}–${price(item.budget[1])}`
      : item.type === "service"
        ? price(item.price)
        : `${state.lang === "zh" ? "¥" : "$"}${price(item.price, { withCur: false })}`;
    return `
      <div class="${cls}" data-item="${item.id}">
        <div class="item-img" style="background:${item.bg};height:${112 + (item.id % 3) * 22}px">${item.emoji}${badgeHtml(item)}</div>
        <div class="item-body">
          <div class="item-title">${esc(title)}</div>
          <div class="item-price">${priceLine}</div>
          ${item.type === "want" ? `<div class="item-meta" style="margin-top:3px">${wantMeta(item)}</div>` : ""}
          <div class="item-meta"><span>${wants} ${state.lang === "zh" ? "人想要" : "want it"}</span><span>${esc(state.lang === "zh" ? item.loc_zh : item.loc_en)}</span></div>
          <div style="display:flex;align-items:center;gap:5px;margin-top:6px"><span style="font-size:14px">${item.seller.emoji}</span><span style="font-size:11px;color:var(--ink-2)">${mask}</span><span class="badge trust" style="background:#F0F6FA;color:var(--ink-2);font-weight:600">${credit}</span></div>
        </div>
      </div>`;
  }

  function renderStatusbar() {
    $("#statusbar").innerHTML = `<span>9:41</span><span class="sb-right">📶 <span>5G</span> 🔋 100%</span>`;
  }

  function renderNav() {
    const navs = [
      { key: "home", emoji: "🏠", label: t("navHome") },
      { key: "city", emoji: "📍", label: t("navCity") },
      { key: "publish", emoji: "＋", label: t("navPublish"), publish: true },
      { key: "want", emoji: "🔍", label: t("navWant") },
      { key: "msg", emoji: "💬", label: t("navMsg") },
      { key: "me", emoji: "👤", label: t("navMe") }
    ];
    $("#bottomnav").innerHTML = navs.map((n) => {
      if (n.publish) return `<div class="nav-publish"><button class="publish-btn" data-nav="publish">＋</button></div>`;
      const active = state.tab === n.key && state.view === "main" ? "active" : "";
      return `<div class="nav-item ${active}" data-nav="${n.key}"><span class="nav-emoji">${n.emoji}</span>${n.label}</div>`;
    }).join("");
  }

  function renderHeader(title, opts) {
    const back = opts && opts.back;
    const right = opts && opts.right ? opts.right : "";
    const raw = opts && opts.raw;
    $("#appheader").innerHTML = `
      <div style="display:flex;align-items:center;gap:10px">
        ${back ? `<div class="header-icon" data-act="back">‹</div>` : ""}
        <div class="app-title">${raw ? title : esc(title)}</div>
      </div>
      <div style="display:flex;gap:8px;align-items:center">${right}</div>`;
  }

  function render() {
    renderStatusbar();
    if (state.view === "detail") return renderDetail();
    if (state.view === "chat") return renderChat();
    if (state.view === "shop") return renderShop();
    if (state.view === "orders") return renderOrders();
    if (state.view === "settings") return renderSettings();
    if (state.view === "fav") return renderFav();
    if (state.view === "profile") return renderProfile();
    if (state.view === "search") return renderSearch();
    if (state.view === "wallet") return renderWallet();
    if (state.view === "dashboard") return renderDashboard();
    if (state.view === "categories") return renderCategories();
    if (state.view === "history") return renderHistory();
    if (state.view === "reviews") return renderReviews();
    if (state.view === "verify") return renderVerify();
    renderNav();
    if (state.tab === "home") renderHome();
    else if (state.tab === "city") renderCity();
    else if (state.tab === "want") renderWant();
    else if (state.tab === "msg") renderMsg();
    else if (state.tab === "me") renderMe();
  }

  function getHomeItems() {
    const f = state.homeFilter;
    let list = ITEMS.filter((i) => i.type === "goods");
    if (f.cat !== "all") list = list.filter((i) => i.cat === f.cat);
    if (f.min !== "") list = list.filter((i) => i.price >= Number(f.min));
    if (f.max !== "") list = list.filter((i) => i.price <= Number(f.max));
    if (f.conds.length) list = list.filter((i) => f.conds.includes(i.cond));
    if (f.ship === "pickup") list = list.filter((i) => i.dist);
    if (f.brand && f.brand !== "all") list = list.filter((i) => (i.brand || BRAND_MAP[i.id]) === f.brand);
    if (f.freeShip) list = list.filter((i) => (ITEM_FLAGS[i.id] && ITEM_FLAGS[i.id].freeShip) || i.dist);
    if (f.inspect) list = list.filter((i) => ITEM_FLAGS[i.id] && ITEM_FLAGS[i.id].inspect);
    if (f.credit === "good") list = list.filter((i) => i.seller.score >= 4.8);
    if (f.region && f.region !== "all") list = list.filter((i) => (state.lang === "zh" ? i.loc_zh : i.loc_en).includes(f.region));
    if (f.sort === "new") list = list.slice().sort((a, b) => b.id - a.id);
    if (f.sort === "priceAsc") list = list.slice().sort((a, b) => a.price - b.price);
    if (f.sort === "priceDesc") list = list.slice().sort((a, b) => b.price - a.price);
    return list;
  }

  function renderHome() {
    renderHeader(`<div class="searchbar" style="flex:1;margin:0" data-act="searchFocus">🔍 <span><b>${t("search")}</b></span></div>`, { raw: true, right: `<span style="font-size:18px">📷</span><span style="font-size:18px">🔔</span>` });
    const goods = getHomeItems();
    const wants = ITEMS.filter((i) => i.type === "want");
    const services = ITEMS.filter((i) => i.type === "service");
    const collect = ITEMS.filter((i) => i.type === "goods" && i.cat === "collect" && (state.collectFilter === "all" || i.subcat === state.collectFilter));
    $("#content").innerHTML = `
      <div class="diamond">
        ${GOOFISH_CATS.slice(0, 8).map((c) => `<div class="diamond-item" data-catopen="${c.v}"><div class="diamond-ico">${c.emoji}</div><div>${state.lang === "zh" ? c.zh : c.en}</div></div>`).join("")}
        <div class="diamond-item" data-catopen="all"><div class="diamond-ico">🧭</div><div>${state.lang === "zh" ? "全部分类" : "All"}</div></div>
      </div>
      <div class="channels">
        <span class="on">${state.lang === "zh" ? "推荐" : "For you"}</span>
        <span>${state.lang === "zh" ? "附近" : "Nearby"}</span>
        <span>${state.lang === "zh" ? "好价" : "Deals"}</span>
        <span>${state.lang === "zh" ? "回收" : "Recycle"}</span>
        <span style="color:#B9C6D1">${state.lang === "zh" ? "直播" : "Live"}</span>
      </div>
      <div class="banner" style="background:linear-gradient(135deg,#FFE7C9,#FFD1A8)">
        <div><div style="font-weight:800;color:#A85C00">🔥 ${state.lang === "zh" ? "好价捡漏" : "Hot deals"}</div><div style="font-size:12px;color:#B9782A">${state.lang === "zh" ? "海外仓尾货 · 低价折扣" : "Warehouse tails · big discounts"}</div></div>
        <span style="font-size:32px">🛍️</span>
      </div>
      <div class="channel-grid">
        ${[["👗", "衣橱捡漏", "时尚美衣低价淘", 162, 34, "#FFE7EC"], ["🎌", "二次元", "烫门新品随手入", 5800, 700, "#EEF0FF"], ["📱", "手机数码", "热门装备省心入", 698, 389, "#E7F6FF"], ["🎫", "省钱卡券", "吃喝玩乐放心购", 990, 986, "#FFF3DF"]].map((c) => `
          <div class="channel-card" style="background:${c[5]}">
            <div style="font-size:28px">${c[0]}</div>
            <div style="font-weight:800;margin-top:2px">${c[1]}</div>
            <div style="font-size:11px;color:var(--ink-2)">${c[2]}</div>
            <div style="margin-top:5px;font-weight:800;color:var(--c3)">${state.lang === "zh" ? "¥" + c[3] : "$" + Math.round(c[3] / RATE)} <small style="color:#B7C2CC;text-decoration:line-through;font-weight:500">${state.lang === "zh" ? "¥" + c[4] : "$" + Math.round(c[4] / RATE)}</small></div>
          </div>`).join("")}
      </div>
      <div class="filterbar">
        <span class="pchip ${state.homeFilter.sort === "default" ? "active" : ""}" data-sort="default">${t("sortDefault")}</span>
        <span class="pchip ${state.homeFilter.sort === "new" ? "active" : ""}" data-sort="new">${t("sortNew")}</span>
        <span class="pchip ${state.homeFilter.sort === "priceAsc" ? "active" : ""}" data-sort="priceAsc">${t("sortPriceAsc")}</span>
        <span class="pchip ${state.homeFilter.sort === "priceDesc" ? "active" : ""}" data-sort="priceDesc">${t("sortPriceDesc")}</span>
        <span class="pchip filter-chip" data-act="openFilter">⚙ ${t("filter")}</span>
      </div>
      <div class="section-title">${t("forYou")} <span>${goods.length}</span></div>
      ${goods.length ? `<div class="feed">${goods.map(itemCard).join("")}</div>` : `<div class="empty">${t("emptyResult")}</div>`}
      ${state.homeFilter.cat === "all" && !state.homeFilter.min && !state.homeFilter.max && !state.homeFilter.conds.length ? `
        <div class="section-title">${t("wants")} <span>›</span></div>
        <div class="feed">${wants.map(itemCard).join("")}</div>
        <div class="section-title">${t("services")} <span>›</span></div>
        <div class="feed">${services.map(itemCard).join("")}</div>
        <div class="section-title">${t("catCollect")} <span>›</span></div>
        <div class="chips" style="padding-top:0">
          ${collectSubs().map((s) => `<span class="pchip ${state.collectFilter === s.v ? "active" : ""}" data-collectsub="${s.v}">${s.n}</span>`).join("")}
        </div>
        <div class="feed">${collect.map(itemCard).join("")}</div>` : ""}`;
  }

  function renderCity() {
    renderHeader(t("localTitle"));
    $("#content").innerHTML = `
      <div class="searchbar">📍 <span><b>${state.lang === "zh" ? "旧金山 · 5 km 内" : "San Francisco · within 5 km"}</b></span></div>
      <div class="card" style="margin-top:12px;background:linear-gradient(135deg,#EAFBFF,#C7EEF8);border:0;min-height:150px;display:grid;place-items:center;text-align:center">
        <div><div style="font-size:38px">🗺️</div><div style="font-weight:700;margin-top:6px">${t("mapTip")}</div><div style="color:var(--ink-2);font-size:12px;margin-top:4px">${t("localSub")}</div></div>
      </div>
      <div class="section-title">${t("localTitle")} <span>›</span></div>
      <div class="feed">${ITEMS.filter((i) => i.type === "goods" && i.dist).map(itemCard).join("")}</div>`;
  }

  function renderWant() {
    renderHeader(t("wantTitle"), { right: `<div class="header-icon" data-act="postWant">＋</div>` });
    const cats = ["all", "watch", "digital", "anime", "handmade"];
    const list = ITEMS.filter((i) => i.type === "want" && (state.wantFilter.cat === "all" || i.cat === state.wantFilter.cat));
    $("#content").innerHTML = `
      <div class="card" style="margin-top:8px;background:linear-gradient(135deg,#F2FBFF,#E3F7FD);border:1px dashed #6ED8EA;font-size:13px;color:var(--ink-2)">${t("wantSub")}</div>
      <div class="chips" style="padding-bottom:0">
        ${cats.map((c) => `<span class="pchip ${state.wantFilter.cat === c ? "active" : ""}" data-wantcat="${c}">${t(c === "all" ? "catAll" : c === "watch" ? "catWatch" : c === "digital" ? "catDigital" : c === "anime" ? "catAnime" : "catHandmade")}</span>`).join("")}
      </div>
      <div class="section-title">${t("wantTitle")} <span>${list.length}</span></div>
      <div class="feed" style="grid-template-columns:1fr">
        ${list.map((item) => `
          <div class="card want-card" style="margin-bottom:10px" data-item="${item.id}">
            <div style="display:flex;gap:10px">
              <div class="item-img" style="width:88px;height:88px;border-radius:12px;background:${item.bg};flex:0 0 auto;display:grid;place-items:center;font-size:34px">${item.emoji}</div>
              <div style="flex:1;min-width:0">
                <div style="font-weight:700;font-size:14px;line-height:1.4">${esc(state.lang === "zh" ? item.title_zh : item.title_en)}</div>
                <div style="color:var(--c3);font-weight:800;margin-top:4px">${t("budget")} ${price(item.budget[0], { withCur: false })}–${price(item.budget[1])}</div>
                <div style="display:flex;gap:6px;align-items:center;margin-top:6px;flex-wrap:wrap">${wantMeta(item)}</div>
              </div>
            </div>
            <div class="tags" style="margin-top:10px">${tags(item)}</div>
            <button class="btn warm block" style="margin-top:10px" data-wantme="${item.id}">${t("wantMe")}</button>
          </div>`).join("")}
      </div>`;
  }

  function renderMsg() {
    renderHeader(t("msgTitle"));
    $("#content").innerHTML = `
      <div class="seg" style="margin:8px 0 10px" id="msgSeg">
        <span class="on" data-msgseg="all">${t("catAll")}</span>
        <span data-msgseg="buy">${state.lang === "zh" ? "买家消息" : "Buying"}</span>
        <span data-msgseg="sell">${state.lang === "zh" ? "卖家消息" : "Selling"}</span>
      </div>
      <div class="card" style="margin-top:8px">
        ${CONVS.map((c) => {
          const last = state.lang === "zh" ? c.last_zh : c.last_en;
          return `<div class="conv" data-conv="${c.id}">
            <div class="avatar" style="background:${c.color}">${c.emoji}</div>
            <div class="conv-main">
              <div class="conv-top"><span class="conv-name">${c.name}</span><span class="conv-time">${c.time}</span></div>
              <div class="conv-msg">${esc(last)}</div>
            </div>
            ${c.unread ? `<span class="unread">${c.unread}</span>` : ""}
            <span style="display:flex;gap:5px;font-size:12px"><span data-convact="pin" data-cid="${c.id}">📌</span><span data-convact="mute" data-cid="${c.id}">🔕</span></span>
          </div>`;
        }).join("")}
      </div>
      <div class="card" style="margin-top:10px">
        <div class="conv"><div class="row-ico" style="background:#EAF6FF">📣</div><div class="conv-main"><div class="conv-name">${t("sysNotice")}</div><div class="conv-msg">${state.lang === "zh" ? "欢迎来到 Yardly，交易请走平台担保" : "Welcome to Yardly, always trade with escrow"}</div></div></div>
      </div>`;
  }

  function renderMe() {
    renderHeader(t("meTitle"), { right: `<div class="header-icon" data-act="settings">⚙️</div>` });
    $("#content").innerHTML = `
      <div class="card" style="margin-top:8px;display:flex;align-items:center;gap:12px">
        <div class="avatar" style="width:56px;height:56px;font-size:26px;background:linear-gradient(135deg,#38D7EA,#1478C9);overflow:hidden">${avatarHtml(state.profile.avatar)}</div>
        <div style="flex:1">
          <div style="font-weight:800;font-size:16px">${esc(state.profile.name)}</div>
          <div style="display:flex;gap:6px;margin-top:5px">${sellerBadges({ verified: true, brand: true })}</div>
          <div style="color:var(--ink-2);font-size:12px;margin-top:5px">${t("credit")} 4.9 · ${t("goodRate")} 98% · ${t("sold")} 12</div>
        </div>
        <button class="btn ghost" style="padding:7px 11px" data-act="editProfile">${t("editProfile")}</button>
      </div>
      <div class="section-title">${t("orders")}</div>
      <div class="card">
        ${[
          ["📦", t("orders"), "", "orders"],
          ["⭐", t("fav"), "", "fav"],
          ["🔍", t("myWant"), "", "wantTab"],
          ["🎭", t("myService"), "", "serviceTab"],
          ["🏷", t("brandAuth"), t("brandStore"), "brand"],
          ["🕘", state.lang === "zh" ? "浏览历史" : "Browse history", "", "history"],
          ["⭐", state.lang === "zh" ? "我的评价" : "My reviews", "", "reviews"],
          ["🛡", state.lang === "zh" ? "认证中心" : "Verification", "", "verify"],
          ["💰", state.lang === "zh" ? "钱包与账单" : "Wallet & billing", "", "wallet"],
          ["📊", state.lang === "zh" ? "卖家数据看板" : "Seller dashboard", "", "dashboard"],
          ["⚙️", t("settings"), "", "settings"]
        ].map(([ico, main, sub, act]) => `
          <div class="row" data-row="${act}">
            <div class="row-left"><div class="row-ico">${ico}</div><div><div class="row-main">${main}</div>${sub ? `<div class="row-sub">${sub}</div>` : ""}</div></div>
            <div class="row-right">›</div>
          </div>`).join("")}
      </div>
      <div class="card" style="margin-top:10px">
        <div class="row" data-row="help"><div class="row-left"><div class="row-ico">💬</div><div class="row-main">${t("help")}</div></div><div class="row-right">›</div></div>
        <div class="row" data-row="agreement"><div class="row-left"><div class="row-ico">🛡</div><div class="row-main">${t("agreement")}</div></div><div class="row-right">›</div></div>
      </div>`;
  }

  function renderProfile() {
    renderHeader(t("profileTitle"), { back: true });
    const p = state.profile;
    $("#bottomnav").innerHTML = "";
    $("#content").innerHTML = `
      <div class="card" style="margin-top:8px;text-align:center">
        <div class="avatar" style="width:76px;height:76px;font-size:34px;margin:0 auto;background:linear-gradient(135deg,#38D7EA,#1478C9);overflow:hidden" data-act="pickAvatar">${avatarHtml(p.avatar)}</div>
        <div class="row-sub" style="margin-top:6px">${t("chooseAvatar")}</div>
      </div>
      <div class="form-label">${t("nickname")}</div>
      <input class="input" id="pfName" value="${esc(p.name)}">
      <div class="form-label">${t("bio")}</div>
      <textarea class="textarea" id="pfBio">${esc(state.lang === "zh" ? p.bio_zh : p.bio_en)}</textarea>
      <div class="form-label">${t("gender")}</div>
      <div class="seg">
        <span class="${p.gender === "male" ? "on" : ""}" data-gender="male">${t("male")}</span>
        <span class="${p.gender === "female" ? "on" : ""}" data-gender="female">${t("female")}</span>
        <span class="${p.gender === "secret" ? "on" : ""}" data-gender="secret">${t("secret")}</span>
      </div>
      <div class="form-label">${t("loc")}</div>
      <input class="input" id="pfLoc" value="${esc(state.lang === "zh" ? p.loc_zh : p.loc_en)}">
      <button class="btn primary block" style="margin-top:18px" data-act="saveProfile">${t("save")}</button>`;
  }

  function renderDetail() {
    const item = itemById(state.itemId);
    if (!item) return (state.view = "main", state.tab = "home", render());
    const title = state.lang === "zh" ? item.title_zh : item.title_en;
    const desc = state.lang === "zh" ? item.desc_zh : item.desc_en;
    const loc = state.lang === "zh" ? item.loc_zh : item.loc_en;
    const condLabel = item.type === "goods" ? t(["condNew", "condLikeNew", "condLight", "condUsed"][Math.min(item.cond || 0, 3)]) : null;
    renderHeader(title.slice(0, 14) + "…", { back: true, right: `<span style="font-size:17px">↗</span>` });
    $("#bottomnav").innerHTML = `
      <div class="actions">
        <button class="btn ghost" data-act="fav">☆ ${t("favorite")}</button>
        <button class="btn warm" data-act="wantIt">💬 ${t("wantIt")}</button>
        ${item.type === "goods" ? `<button class="btn ghost" data-act="offer">✏️ ${state.lang === "zh" ? "出价" : "Offer"}</button>` : ""}
        ${item.type === "want" ? `<button class="btn primary" data-act="respond">${t("wantMe")}</button>` : `<button class="btn primary" data-act="buy">${t("buyNow")}</button>`}
      </div>`;
    $("#content").innerHTML = `
      <div class="hero" style="background:${item.bg}">${item.emoji}<div class="dots"><span class="dot on"></span><span class="dot"></span><span class="dot"></span></div></div>
      <div style="padding:12px 2px 0">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
          <div class="detail-price">${item.type === "want" ? `${t("budget")} ${price(item.budget[0], { withCur: false })}–${price(item.budget[1])}` : price(item.price)}${item.orig && item.type === "goods" ? `<small>${price(item.orig)}</small>` : ""}</div>
        </div>
        <div style="font-size:16px;font-weight:700;margin-top:8px;line-height:1.45">${esc(title)}</div>
        <div class="kv">${condLabel ? `<span>${t("condition")} · ${condLabel}</span>` : ""}<span>${t("location")} · ${esc(loc)}</span><span>${t("browse")} ${item.browse}</span>${item.dist ? `<span>📍 ${item.dist}</span>` : ""}</div>
        <div class="kv">${tags(item)}</div>
        <div class="card">
          <div class="seller-row" data-act="shop">
            <div class="avatar" style="background:${item.seller.color}">${item.seller.emoji}</div>
            <div style="flex:1">
              <div class="seller-name">${item.seller.name} ${sellerBadges(item.seller)}</div>
              <div class="seller-sub">${t("credit")} ${item.seller.score} · ${t("sold")} ${item.seller.sold}</div>
            </div>
            <button class="btn ghost" style="padding:8px 12px" data-act="follow">${state.following ? "✓" : "+"} ${state.lang === "zh" ? "关注" : "Follow"}</button>
          </div>
        </div>
        <div class="section-title">${t("desc2")}</div>
        <div class="desc">${esc(desc)}</div>
        <div class="section-title">${t("escrow")}</div>
        <div class="card" style="font-size:12.5px;color:var(--ink-2);line-height:1.8">
          🛡 ${t("escrowSub")}<br>🔁 ${t("autoConfirm")}${item.type === "goods" ? `<br>🔍 ${t("inspect")}` : ""}${item.dist ? `<br>🤝 ${t("pickup")}` : `<br>🚚 ${t("freeShip")}`}
          ${ITEM_FLAGS[item.id] && ITEM_FLAGS[item.id].inspect ? `<button class="btn primary block" style="margin-top:10px" data-act="inspect">🔍 ${state.lang === "zh" ? "申请验货" : "Request inspection"}</button>` : ""}
        </div>
      </div>`;
  }

  function renderShop() {
    const item = itemById(state.itemId);
    if (!item) return (state.view = "main", state.tab = "home", render());
    const s = item.seller;
    const own = ITEMS.filter((i) => i.seller.name === s.name);
    renderHeader(`${s.name} ${state.lang === "zh" ? "的店铺" : "'s shop"}`, { back: true });
    $("#bottomnav").innerHTML = "";
    $("#content").innerHTML = `
      <div class="card" style="margin-top:8px;text-align:center">
        <div class="avatar" style="width:72px;height:72px;font-size:34px;margin:0 auto;background:${s.color}">${s.emoji}</div>
        <div style="font-weight:800;font-size:18px;margin-top:8px">${s.name}</div>
        <div style="display:flex;gap:6px;justify-content:center;margin-top:8px">${sellerBadges(s)}</div>
        <div style="display:flex;gap:8px;justify-content:center;margin-top:12px">
          <div style="flex:1"><div style="font-weight:800;color:var(--c3)">${s.score}</div><div style="font-size:11px;color:var(--ink-2)">${t("credit")}</div></div>
          <div style="flex:1"><div style="font-weight:800">98%</div><div style="font-size:11px;color:var(--ink-2)">${t("goodRate")}</div></div>
          <div style="flex:1"><div style="font-weight:800">${s.sold}</div><div style="font-size:11px;color:var(--ink-2)">${t("sold")}</div></div>
        </div>
        <button class="btn ${state.following ? "ghost" : "primary"} block" style="margin-top:12px" data-act="follow">${state.following ? "✓ " : "+ "}${state.lang === "zh" ? "关注卖家" : "Follow"}</button>
      </div>
      <div class="section-title">${state.lang === "zh" ? "在售商品" : "Active listings"} <span>${own.length}</span></div>
      <div class="feed">${own.map(itemCard).join("")}</div>`;
  }

  function renderChat() {
    const conv = convById(state.convId);
    const item = conv ? itemById(conv.itemId) : null;
    if (!conv) return (state.view = "main", state.tab = "msg", render());
    const title = item ? (state.lang === "zh" ? item.title_zh : item.title_en) : "";
    renderHeader(`<span class="chat-head"><span class="back" data-act="back">‹</span><span class="avatar" style="width:30px;height:30px;font-size:15px;background:${conv.color}">${conv.emoji}</span> ${conv.name}</span>`, { back: false, raw: true });
    $("#bottomnav").innerHTML = "";
    const msgs = [
      { dir: "sys", text: state.lang === "zh" ? "你们已就商品开始沟通，交易请走平台担保" : "You started chatting about this item. Always trade with escrow." },
      { dir: "in", text: state.lang === "zh" ? "还在，有什么想问的？" : "Yes, still available. What would you like to know?" },
      { dir: "out", text: state.lang === "zh" ? "最低多少？" : "What's your best price?", read: true },
      { dir: "in", text: state.lang === "zh" ? "可以小刀，你开个价" : "Open to offers, make me an offer" }
    ];
    $("#content").innerHTML = `
      <div class="chat-body">
        ${item ? `<div class="product-mini" data-item="${item.id}"><div class="thumb" style="background:${item.bg}">${item.emoji}</div><div style="flex:1;min-width:0"><div style="font-weight:700;font-size:13px">${esc(title)}</div><div style="color:var(--c3);font-weight:800;margin-top:3px">${price(item.price)}</div></div></div>` : ""}
        ${msgs.map((m) => `<div>${m.read ? `<div class="row-sub" style="text-align:right;font-size:10px;color:#A7B9C8;margin:-4px 2px 2px">${state.lang === "zh" ? "已读" : "Read"}</div>` : ""}<div class="bubble ${m.dir === "sys" ? "sys" : m.dir}">${m.text}</div></div>`).join("")}
      </div>`;
    const input = document.createElement("div");
    input.className = "chat-input";
    input.innerHTML = `<button class="send" id="chatImage" style="background:#F0F6FA;color:var(--ink)">🖼</button><button class="send" id="chatVoice" style="background:#F0F6FA;color:var(--ink)">🎤</button><input id="chatText" placeholder="${t("chatInput")}"><button class="send" id="chatSend">➤</button>`;
    $("#content").appendChild(input);
    const quick = document.createElement("div");
    quick.className = "quick";
    quick.innerHTML = `<span>${t("quick1")}</span><span>${t("quick2")}</span><span>${t("quick3")}</span>`;
    $("#content").appendChild(quick);
  }

  function renderOrders() {
    renderHeader(t("orders"), { back: true });
    const tabs = t("orderTabs");
    $("#content").innerHTML = `
      <div class="seg" style="margin:8px 0 12px" id="orderSeg">
        ${tabs.map((x, i) => `<span class="${i === 0 ? "on" : ""}" data-oseg="${i}">${x}</span>`).join("")}
      </div>
      <div class="feed" style="grid-template-columns:1fr">
        ${state.orders.map((o) => {
          const item = itemById(o.itemId);
          const status = o.status;
          const statusLabel = t(status === "waitShip" ? "waitShip" : status === "waitRecv" ? "waitRecv" : "waitReview");
          const btn = status === "waitShip" ? "shipBtn" : status === "waitRecv" ? "confirmBtn" : "reviewBtn";
          return `<div class="card" style="margin-bottom:10px">
            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--ink-2)"><span>${t("orderNo")} ${o.id}</span><span style="color:var(--c3);font-weight:700">${statusLabel}</span></div>
            <div class="product-mini" style="margin-top:10px"><div class="thumb" style="background:${item.bg}">${item.emoji}</div><div style="flex:1"><div style="font-weight:700;font-size:13px">${esc(state.lang === "zh" ? item.title_zh : item.title_en)}</div><div style="color:var(--c3);font-weight:800;margin-top:3px">${price(item.price)}</div></div></div>
            ${o.status === "waitRecv" ? `<div class="row-sub" style="margin-top:8px;color:var(--c3);font-weight:700;cursor:pointer" data-track="${o.id}">📦 ${t("trackTitle")} ›</div>` : ""}
            <button class="btn primary block" style="margin-top:10px" data-order="${o.id}" data-status="${status}">${t(btn)}</button>
            ${o.status === "waitRecv" || o.status === "waitReview" ? `<button class="btn ghost block" style="margin-top:8px" data-act="aftersale">${state.lang === "zh" ? "申请售后" : "After-sale"}</button>` : ""}
            ${o.status === "waitReview" ? `<button class="btn ghost block" style="margin-top:8px" data-act="followReview">✏️ ${state.lang === "zh" ? "追评" : "Follow-up review"}</button>` : ""}
          </div>`;
        }).join("")}
      </div>`;
  }

  function renderFav() {
    renderHeader(t("fav"), { back: true });
    $("#content").innerHTML = `<div class="section-title">${t("fav")}</div><div class="feed">${ITEMS.slice(0, 6).map(itemCard).join("")}</div>`;
  }

  function renderWallet() {
    renderHeader(state.lang === "zh" ? "钱包与账单" : "Wallet & billing", { back: true });
    $("#bottomnav").innerHTML = "";
    $("#content").innerHTML = `
      <div class="card" style="margin-top:8px;text-align:center;background:linear-gradient(135deg,#38D7EA,#1478C9);color:#fff;border:0">
        <div style="font-size:12px;opacity:.85">${state.lang === "zh" ? "账户余额（演示）" : "Balance (demo)"}</div>
        <div style="font-size:30px;font-weight:800;margin-top:4px">${price(1286.5)}</div>
        <button class="btn warm" style="margin-top:12px;background:#fff;color:#1478C9">${state.lang === "zh" ? "提现" : "Withdraw"}</button>
      </div>
      <div class="section-title">${state.lang === "zh" ? "账单明细" : "Transactions"}</div>
      <div class="card">
        <div class="row"><div class="row-left"><div class="row-ico">💵</div><div class="row-main">${state.lang === "zh" ? "卖出机械腕表" : "Sold automatic watch"}</div></div><div style="color:var(--green);font-weight:700">+$3,200</div></div>
        <div class="row"><div class="row-left"><div class="row-ico">📦</div><div class="row-main">${state.lang === "zh" ? "平台服务费（首期免费）" : "Platform fee (free now)"}</div></div><div style="color:var(--ink-2)">$0</div></div>
        <div class="row"><div class="row-left"><div class="row-ico">💳</div><div class="row-main">${state.lang === "zh" ? "购买折叠自行车" : "Bought folding bike"}</div></div><div style="color:var(--danger)">-$190</div></div>
      </div>`;
  }

  function renderDashboard() {
    renderHeader(state.lang === "zh" ? "卖家数据看板" : "Seller dashboard", { back: true });
    $("#bottomnav").innerHTML = "";
    $("#content").innerHTML = `
      <div class="card" style="margin-top:8px">
        <div style="display:flex;gap:10px;text-align:center">
          <div style="flex:1"><div style="font-weight:800;font-size:18px">1,286</div><div style="font-size:11px;color:var(--ink-2)">${state.lang === "zh" ? "曝光" : "Views"}</div></div>
          <div style="flex:1"><div style="font-weight:800;font-size:18px">96</div><div style="font-size:11px;color:var(--ink-2)">${state.lang === "zh" ? "咨询" : "Chats"}</div></div>
          <div style="flex:1"><div style="font-weight:800;font-size:18px">12</div><div style="font-size:11px;color:var(--ink-2)">${state.lang === "zh" ? "成交" : "Sold"}</div></div>
        </div>
      </div>
      <div class="section-title">${state.lang === "zh" ? "近7天趋势" : "Last 7 days"}</div>
      <div class="card" style="display:flex;align-items:flex-end;gap:8px;height:140px;padding:16px 12px">
        ${[40, 55, 35, 70, 62, 88, 96].map((h) => `<div style="flex:1;background:linear-gradient(180deg,#38D7EA,#1478C9);border-radius:6px 6px 0 0;height:${h}%"></div>`).join("")}
      </div>
      <div class="section-title">${state.lang === "zh" ? "在售商品" : "Active listings"}</div>
      <div class="feed">${ITEMS.filter((i) => i.type === "goods").slice(0, 4).map(itemCard).join("")}</div>`;
  }

  function renderSearch() {
    renderHeader(t("search"), { back: true });
    $("#bottomnav").innerHTML = "";
    const q = state.query.trim().toLowerCase();
    const results = q ? ITEMS.filter((i) => (state.lang === "zh" ? i.title_zh : i.title_en).toLowerCase().includes(q) || (state.lang === "zh" ? i.desc_zh : i.desc_en).toLowerCase().includes(q)) : [];
    const hot = ["热水袋", "穿戴甲", "儿童羽绒服", "巧克力", "手机壳", "苹果手机"];
    const hist = ["机械表", "游戏机", "球星卡"];
    $("#content").innerHTML = `
      <div class="searchbar" style="margin-top:4px">
        <input id="searchInput" class="input" style="border:0;padding:0;background:transparent" placeholder="${t("search")}" value="${esc(state.query)}">
        <span style="display:flex;gap:8px"><span data-act="imgSearch">📷</span><span data-act="voiceSearch">🎙️</span></span>
      </div>
      ${q ? `<div class="section-title">${t("searchResults")} <span>${results.length}</span></div>${results.length ? `<div class="feed">${results.map(itemCard).join("")}</div>` : `<div class="empty">${t("noResult")}</div>`}` : `
        <div class="section-title">${t("searchHistory")} <span data-act="clearHistory">${t("clear")}</span></div>
        <div class="tags">${hist.map((x) => `<span data-search="${x}">${x}</span>`).join("")}</div>
        <div class="section-title">${t("hotSearch")}</div>
        <div class="tags">${hot.map((x, i) => `<span data-search="${x}">${i === 0 ? "🔥" : ""} ${x}</span>`).join("")}</div>`}
    `;
    const input = $("#searchInput");
    if (input) {
      input.addEventListener("input", () => { state.query = input.value; renderSearch(); });
      input.focus();
    }
  }

  function renderCategories() {
    renderHeader(state.lang === "zh" ? "全部分类" : "All categories", { back: true });
    $("#bottomnav").innerHTML = "";
    const g = GOOFISH_CATS[state.catGroup] || GOOFISH_CATS[0];
    $("#content").innerHTML = `
      <div class="cat-layout">
        <div class="cat-left">
          ${GOOFISH_CATS.map((c, i) => `<div class="cat-left-item ${i === state.catGroup ? "on" : ""}" data-catgroup="${i}">${state.lang === "zh" ? c.zh : c.en}</div>`).join("")}
        </div>
        <div class="cat-right">
          <div class="section-title" style="margin-top:0">${state.lang === "zh" ? g.zh : g.en}</div>
          <div class="tags">${g.subs.map((s) => `<span data-subcat="${g.v}:${s}">${s}</span>`).join("")}</div>
        </div>
      </div>`;
  }

  function renderHistory() {
    renderHeader(state.lang === "zh" ? "浏览历史" : "Browse history", { back: true });
    $("#bottomnav").innerHTML = "";
    const items = state.history.map(itemById).filter(Boolean);
    $("#content").innerHTML = `
      <div class="section-title">${state.lang === "zh" ? "最近看过" : "Recently viewed"} <span>${items.length}</span></div>
      ${items.length ? `<div class="feed">${items.map(itemCard).join("")}</div>` : `<div class="empty">${t("noResult")}</div>`}`;
  }

  function renderReviews() {
    renderHeader(state.lang === "zh" ? "我的评价" : "My reviews", { back: true });
    $("#bottomnav").innerHTML = "";
    $("#content").innerHTML = `
      <div class="seg" style="margin:8px 0 12px"><span class="on">${state.lang === "zh" ? "收到的评价" : "Received"}</span><span>${state.lang === "zh" ? "发出的评价" : "Given"}</span></div>
      <div class="card" style="margin-bottom:10px">
        <div class="conv"><div class="avatar" style="background:#35B8D6">🦁</div><div class="conv-main"><div class="conv-name">Leo</div><div class="conv-msg">${state.lang === "zh" ? "描述相符，发货很快，沟通顺畅。" : "As described, fast shipping, great communication."}</div><div class="stars" style="font-size:16px">★★★★★</div></div></div>
      </div>
      <div class="card" style="margin-bottom:10px">
        <div class="conv"><div class="avatar" style="background:#7A9BE0">🐱</div><div class="conv-main"><div class="conv-name">Mia</div><div class="conv-msg">${state.lang === "zh" ? "卖家耐心，包装很仔细。" : "Patient seller, careful packing."}</div><div class="stars" style="font-size:16px">★★★★★</div></div></div>
      </div>
      <div class="card">
        <div class="conv"><div class="avatar" style="background:#58B7A6">🐻</div><div class="conv-main"><div class="conv-name">Sam</div><div class="conv-msg">${state.lang === "zh" ? "东西和描述一致，推荐。" : "Item matched description, recommended."}</div><div class="stars" style="font-size:16px">★★★★☆</div></div></div>
      </div>`;
  }

  function renderVerify() {
    renderHeader(state.lang === "zh" ? "认证中心" : "Verification", { back: true });
    $("#bottomnav").innerHTML = "";
    const rows = [
      ["✅", state.lang === "zh" ? "邮箱认证" : "Email", state.lang === "zh" ? "已认证" : "Verified", "done"],
      ["🪪", state.lang === "zh" ? "实名认证" : "ID verification", state.lang === "zh" ? "去认证" : "Verify", "todo"],
      ["🏷", t("brandAuth"), state.lang === "zh" ? "去申请" : "Apply", "todo"],
      ["⭐", t("star"), state.lang === "zh" ? "去申请" : "Apply", "todo"],
      ["🌟", t("celebrity"), state.lang === "zh" ? "暂未开放" : "Closed", "no"]
    ];
    $("#content").innerHTML = `
      <div class="section-title">${state.lang === "zh" ? "我的认证" : "My verification"}</div>
      <div class="card">
        ${rows.map(([ico, main, sub, st]) => `<div class="row"><div class="row-left"><div class="row-ico">${ico}</div><div><div class="row-main">${main}</div><div class="row-sub">${sub}</div></div></div><div class="row-right" style="color:${st === "done" ? "var(--green)" : st === "no" ? "var(--ink-2)" : "var(--c3)"}">${sub}</div></div>`).join("")}
      </div>`;
  }

  function renderSettings() {
    renderHeader(t("settingsTitle"), { back: true });
    const locLabel = state.perms.loc === "while" ? t("allowWhile") : state.perms.loc === "once" ? t("allowOnce") : t("dontAllow");
    const trackLabel = state.perms.track === "allow" ? t("allow") : t("askNotTrack");
    $("#content").innerHTML = `
      <div class="section-title">${t("lang")}</div>
      <div class="card">
        <div class="row" data-row="lang">
          <div class="row-left"><div class="row-ico">🌐</div><div><div class="row-main">${t("lang")}</div><div class="row-sub">${t("langVal")}</div></div></div>
          <div class="row-right">›</div>
        </div>
        <div class="row">
          <div class="row-left"><div class="row-ico">💱</div><div><div class="row-main">${t("currency")}</div><div class="row-sub">${t("currencySub")}</div></div></div>
        </div>
      </div>
      <div class="section-title">${t("permission")}</div>
      <div class="card">
        <div class="row" data-perm="sound"><div class="row-left"><div class="row-ico">🔔</div><div><div class="row-main">${t("notifSound")}</div><div class="row-sub">${t("notifSoundSub")}</div></div></div><div class="switch ${state.notifSound ? "on" : ""}"></div></div>
        <div class="row" data-perm="vibrate"><div class="row-left"><div class="row-ico">📳</div><div><div class="row-main">${t("notifVibrate")}</div><div class="row-sub">${t("notifVibrateSub")}</div></div></div><div class="switch ${state.notifVibrate ? "on" : ""}"></div></div>
        <div class="row" data-perm="loc"><div class="row-left"><div class="row-ico">📍</div><div><div class="row-main">${t("locPerm")}</div><div class="row-sub">${t("locPermSub")}</div></div></div><div class="row-right">${locLabel}</div></div>
        <div class="row" data-perm="track"><div class="row-left"><div class="row-ico">🧭</div><div><div class="row-main">${t("trackPerm")}</div><div class="row-sub">${t("trackPermSub")}</div></div></div><div class="row-right">${trackLabel}</div></div>
      </div>
      <div class="section-title">${state.lang === "zh" ? "通知与隐私" : "Notifications & privacy"}</div>
      <div class="card">
        <div class="row"><div class="row-left"><div class="row-ico">🌙</div><div><div class="row-main">${state.lang === "zh" ? "免打扰时段" : "Do not disturb"}</div><div class="row-sub">${state.lang === "zh" ? "夜间静音提醒" : "Silence at night"}</div></div></div><div class="row-right">23:00–08:00</div></div>
        <div class="row"><div class="row-left"><div class="row-ico">📍</div><div><div class="row-main">${state.lang === "zh" ? "位置可见范围" : "Location visibility"}</div><div class="row-sub">${state.lang === "zh" ? "发布位置展示范围" : "Shown on listings"}</div></div></div><div class="row-right">${state.lang === "zh" ? "城市" : "City"}</div></div>
        <div class="row"><div class="row-left"><div class="row-ico">👥</div><div><div class="row-main">${state.lang === "zh" ? "谁可以看我的动态" : "Who can see activity"}</div><div class="row-sub">${state.lang === "zh" ? "动态可见范围" : "Activity visibility"}</div></div></div><div class="row-right">${state.lang === "zh" ? "所有人" : "Everyone"}</div></div>
      </div>
      <div class="card" style="margin-top:10px">
        <div class="row" data-row="agreement"><div class="row-left"><div class="row-ico">🛡</div><div class="row-main">${t("agreement")}</div></div><div class="row-right">›</div></div>
      </div>
      <div style="text-align:center;color:var(--ink-2);font-size:11px;padding:16px 0 8px">Yardly Demo · v1+v2 · 仅供演示</div>`;
  }

  function openPublishSheet() {
    $("#overlay").hidden = false;
    $("#sheet").hidden = false;
    $("#sheet").innerHTML = `
      <div class="sheet-handle"></div>
      <div style="font-size:17px;font-weight:800;margin-bottom:6px">${t("publish")}</div>
      <div class="sheet-item" data-publish="sell"><div class="sheet-ico">📦</div><div><div class="sheet-title">${t("sell")}</div><div class="sheet-sub">${state.lang === "zh" ? "发布二手、闲置、尾货商品" : "List pre-owned, idle or discounted items"}</div></div></div>
      <div class="sheet-item" data-publish="want"><div class="sheet-ico">🔍</div><div><div class="sheet-title">${t("wantPost")}</div><div class="sheet-sub">${state.lang === "zh" ? "发布你的需求，等待卖家报价" : "Post what you need, wait for offers"}</div></div></div>
      <div class="sheet-item" data-publish="service"><div class="sheet-ico">🎭</div><div><div class="sheet-title">${t("servicePost")}</div><div class="sheet-sub">${state.lang === "zh" ? "发布手工定制或本地服务" : "Offer custom work or local services"}</div></div></div>`;
  }

  function openPublishForm(kind) {
    closeOverlays();
    const titles = { sell: "formSell", want: "formWant", service: "formService" };
    $("#overlay").hidden = false;
    $("#modal").hidden = false;
    const isWant = kind === "want";
    const isService = kind === "service";
    $("#modal").innerHTML = `
      <div class="modal-box">
        <div class="modal-title">${t(titles[kind])}</div>
        <div class="form-label">${t("uploading")}</div>
        <div class="img-pick"><div>＋</div><div>📷</div><div>🖼</div></div>
        <div class="form-label">${t("title")}</div>
        <input class="input" placeholder="${t("title")}">
        ${isWant ? `<div class="form-label">${t("budgetLabel")}</div><input class="input" placeholder="80 – 350">` : `<div class="form-label">${t("price")}</div><input class="input" placeholder="0.00">`}
        <div class="form-label">${isWant ? t("need") : isService ? t("serviceDesc") : t("desc")}</div>
        <textarea class="textarea"></textarea>
        ${!isWant && !isService ? `
          <div class="form-label">${t("brand")}</div>
          <input class="input" placeholder="Apple / Rolex / Sony…">
          <div class="form-label">${t("cond")}</div>
          <select class="input">${[1, 2, 3, 4].map((c) => `<option>${t(["condNew", "condLikeNew", "condLight", "condUsed"][c - 1])}</option>`).join("")}</select>
          <div class="form-label">${t("qty")}</div>
          <input class="input" value="1">
          <div class="form-label">${t("way")}</div>
          <div class="chips" style="padding:4px 0"><span class="pchip active">🚚 ${t("freeShip")}</span><span class="pchip">${t("ship")}</span><span class="pchip">${t("pickup")}</span></div>
          <div class="form-label">${t("loc")}</div>
          <input class="input" placeholder="San Francisco, CA">
        ` : ""}
        ${isService ? `<div class="form-label">${t("duration")}</div><input class="input" placeholder="${state.lang === "zh" ? "约 2–4 周" : "2–4 weeks"}">` : ""}
        <div class="modal-actions">
          <button class="btn ghost" data-act="voiceDesc">🎤 ${t("voiceSearch")}</button>
          <button class="btn ghost" data-act="draft">${state.lang === "zh" ? "存草稿" : "Save draft"}</button>
        </div>
        <button class="btn primary block" style="margin-top:12px" data-submit="${kind}">${t("submit")}</button>
      </div>`;
  }

  function openFilterSheet() {
    const f = state.homeFilter;
    $("#overlay").hidden = false;
    $("#sheet").hidden = false;
    $("#sheet").innerHTML = `
      <div class="sheet-handle"></div>
      <div style="font-size:17px;font-weight:800;margin-bottom:10px">${t("filterTitle")}</div>
      <div class="form-label">${t("catAll")}</div>
      <div class="chips" style="padding:4px 0">
        ${["all", "watch", "digital", "second", "anime", "handmade", "collect"].map((c) => `<span class="pchip ${f.cat === c ? "active" : ""}" data-fcat="${c}">${t(c === "all" ? "catAll" : c === "watch" ? "catWatch" : c === "digital" ? "catDigital" : c === "second" ? "catSecond" : c === "anime" ? "catAnime" : c === "handmade" ? "catHandmade" : "catCollect")}</span>`).join("")}
      </div>
      <div class="form-label">${t("priceRange")}</div>
      <div style="display:flex;gap:10px">
        <input class="input" id="fMin" placeholder="${t("min")}" value="${f.min}">
        <input class="input" id="fMax" placeholder="${t("max")}" value="${f.max}">
      </div>
      <div class="form-label">${t("condPick")}</div>
      <div class="chips" style="padding:4px 0">
        ${[1, 2, 3, 4].map((c) => `<span class="pchip ${f.conds.includes(c) ? "active" : ""}" data-fcond="${c}">${t(["condNew", "condLikeNew", "condLight", "condUsed"][c - 1])}</span>`).join("")}
      </div>
      <div class="form-label">${t("shipWay")}</div>
      <div class="chips" style="padding:4px 0">
        <span class="pchip ${f.ship === "all" ? "active" : ""}" data-fship="all">${t("catAll")}</span>
        <span class="pchip ${f.ship === "ship" ? "active" : ""}" data-fship="ship">${t("ship")}</span>
        <span class="pchip ${f.ship === "pickup" ? "active" : ""}" data-fship="pickup">${t("pickup")}</span>
      </div>
      <div class="form-label">${t("brand")}</div>
      <div class="chips" style="padding:4px 0">
        ${brandList().map((b) => `<span class="pchip ${f.brand === b.v ? "active" : ""}" data-fbrand="${b.v}">${b.n}</span>`).join("")}
      </div>
      <div class="form-label">${state.lang === "zh" ? "服务与卖家" : "Service & seller"}</div>
      <div class="chips" style="padding:4px 0">
        <span class="pchip ${f.freeShip ? "active" : ""}" data-ffree="1">🚚 ${t("freeShip")}</span>
        <span class="pchip ${f.inspect ? "active" : ""}" data-finspect="1">🔍 ${t("inspect")}</span>
        <span class="pchip ${f.credit === "good" ? "active" : ""}" data-fcredit="good">⭐ ${t("goodRate")}</span>
      </div>
      <div class="form-label">${t("location")}</div>
      <div class="chips" style="padding:4px 0">
        ${["all", "CA", "NY", "WA", "TX", "OR"].map((r) => `<span class="pchip ${f.region === r ? "active" : ""}" data-fregion="${r}">${r === "all" ? t("catAll") : r}</span>`).join("")}
      </div>
      <div class="modal-actions">
        <button class="btn ghost" data-act="resetFilter">${t("reset")}</button>
        <button class="btn primary" data-act="applyFilter">${t("apply")}</button>
      </div>`;
  }

  function openOrderModal(itemId) {
    const item = itemById(itemId);
    closeOverlays();
    $("#overlay").hidden = false;
    $("#modal").hidden = false;
    $("#modal").innerHTML = `
      <div class="modal-box">
        <div class="modal-title">${t("buyTitle")}</div>
        <div class="modal-sub">${esc(state.lang === "zh" ? item.title_zh : item.title_en)}</div>
        <div class="card" style="margin-top:14px">
          <div class="row" data-ship="ship"><div class="row-left"><div class="row-ico">📦</div><div class="row-main">${t("shipTo")}</div></div><div class="row-right">✓</div></div>
          <div class="row" data-ship="pickup"><div class="row-left"><div class="row-ico">🤝</div><div class="row-main">${t("pickupAt")}</div></div></div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:16px"><span style="color:var(--ink-2)">${state.lang === "zh" ? "合计" : "Total"}</span><span class="detail-price">${price(item.price)}</span></div>
        <button class="btn primary block" style="margin-top:14px" data-pay="${item.id}">${t("confirmBuy")}</button>
      </div>`;
  }

  function openOfferModal(itemId) {
    const item = itemById(itemId);
    closeOverlays();
    $("#overlay").hidden = false;
    $("#modal").hidden = false;
    $("#modal").innerHTML = `
      <div class="modal-box">
        <div class="modal-title">${state.lang === "zh" ? "向卖家出价" : "Make an offer"}</div>
        <div class="modal-sub">${esc(state.lang === "zh" ? item.title_zh : item.title_en)}</div>
        <div class="form-label">${state.lang === "zh" ? "你的出价（美元）" : "Your offer (USD)"}</div>
        <input class="input" id="offerPrice" value="${Math.round(item.price * 0.9)}">
        <div class="modal-sub" style="margin-top:8px">${state.lang === "zh" ? "卖家接受后生成订单" : "Order is created if the seller accepts"}</div>
        <button class="btn primary block" style="margin-top:14px" data-offersubmit="${item.id}">${state.lang === "zh" ? "发送出价" : "Send offer"}</button>
      </div>`;
  }

  function openInspectModal(itemId) {
    closeOverlays();
    $("#overlay").hidden = false;
    $("#modal").hidden = false;
    const steps = state.lang === "zh"
      ? [["寄验货中心", "卖家将商品寄往平台验货中心"], ["平台鉴定", "鉴定真伪并拍摄高清图"], ["出具报告", "生成验货报告"], ["寄给买家", "买家确认后放款"]]
      : [["Ship to center", "Seller ships to inspection center"], ["Authenticate", "Verify and photograph"], ["Report", "Generate inspection report"], ["Deliver", "Release after buyer confirms"]];
    $("#modal").innerHTML = `
      <div class="modal-box">
        <div class="modal-title">${state.lang === "zh" ? "验货宝 · 平台验货" : "Inspection service"}</div>
        <div class="modal-sub">${state.lang === "zh" ? "高价值商品先验货再成交，防止调包" : "Inspect before deal, prevents swapping"}</div>
        <div style="margin-top:14px">${steps.map((s, i) => `<div style="display:flex;gap:10px;padding-bottom:12px"><div style="width:18px;height:18px;border-radius:50%;background:var(--c3);color:#fff;display:grid;place-items:center;font-size:11px">${i + 1}</div><div><div style="font-weight:700;font-size:13px">${s[0]}</div><div style="color:var(--ink-2);font-size:12px;margin-top:2px">${s[1]}</div></div></div>`).join("")}</div>
        <button class="btn primary block" data-inspectgo="${itemId}">${state.lang === "zh" ? "申请验货" : "Request inspection"}</button>
      </div>`;
  }

  function openAftersaleModal() {
    closeOverlays();
    $("#overlay").hidden = false;
    $("#modal").hidden = false;
    $("#modal").innerHTML = `
      <div class="modal-box">
        <div class="modal-title">${state.lang === "zh" ? "申请售后" : "After-sale request"}</div>
        <div class="modal-sub">${state.lang === "zh" ? "选择售后类型，协商不成可申请平台仲裁" : "Choose a type; escalate to arbitration if needed"}</div>
        <div class="card" style="margin-top:14px">
          <div class="row" data-aftersale="refund"><div class="row-left"><div class="row-ico">💰</div><div><div class="row-main">${state.lang === "zh" ? "仅退款" : "Refund only"}</div><div class="row-sub">${state.lang === "zh" ? "未收到货或卖家同意" : "Not received or seller agreed"}</div></div></div><div class="row-right">›</div></div>
          <div class="row" data-aftersale="return"><div class="row-left"><div class="row-ico">📦</div><div><div class="row-main">${state.lang === "zh" ? "退货退款" : "Return & refund"}</div><div class="row-sub">${state.lang === "zh" ? "寄回商品后退款" : "Refund after return"}</div></div></div><div class="row-right">›</div></div>
          <div class="row" data-aftersale="arbitrate"><div class="row-left"><div class="row-ico">⚖️</div><div><div class="row-main">${state.lang === "zh" ? "申请平台仲裁" : "Request arbitration"}</div><div class="row-sub">${state.lang === "zh" ? "客服介入处理" : "Platform support steps in"}</div></div></div><div class="row-right">›</div></div>
        </div>
      </div>`;
  }

  function openReviewModal(orderId) {
    closeOverlays();
    $("#overlay").hidden = false;
    $("#modal").hidden = false;
    $("#modal").innerHTML = `
      <div class="modal-box">
        <div class="modal-title">${t("reviewTitle")}</div>
        <div class="modal-sub">${t("reviewSub")}</div>
        <div class="stars" style="text-align:center;margin-top:14px">★★★★★</div>
        <div class="tag-pick">${["描述相符", "卖家耐心", "发货快", "包装好"].map((x) => `<span>${x}</span>`).join("")}</div>
        <textarea class="textarea" style="margin-top:14px" placeholder="${state.lang === "zh" ? "写下你的评价…" : "Write a review…"}"></textarea>
        <button class="btn primary block" style="margin-top:14px" data-review="${orderId}">${t("submitReview")}</button>
      </div>`;
  }

  function openTrackingModal(orderId) {
    closeOverlays();
    $("#overlay").hidden = false;
    $("#modal").hidden = false;
    const stepsZh = [["已揽收", "USPS 已取件", "12-30 16:20"], ["运输中", "到达旧金山分拣中心", "12-30 22:40"], ["派送中", "快递员正在派送", "12-31 08:05"], ["待签收", "预计今天送达，请留意签收", "12-31 14:00"]];
    const stepsEn = [["Picked up", "USPS picked up the package", "12-30 16:20"], ["In transit", "Arrived at San Francisco facility", "12-30 22:40"], ["Out for delivery", "Courier is delivering", "12-31 08:05"], ["Arriving", "Expected today, please sign for it", "12-31 14:00"]];
    const steps = state.lang === "zh" ? stepsZh : stepsEn;
    $("#modal").innerHTML = `
      <div class="modal-box">
        <div class="modal-title">${t("trackTitle")}</div>
        <div class="modal-sub">USPS · ${orderId}</div>
        <div style="margin-top:16px">
          ${steps.map((s, i) => `
            <div style="display:flex;gap:12px;padding-bottom:16px;position:relative">
              <div style="text-align:center">
                <div style="width:14px;height:14px;border-radius:50%;background:${i === steps.length - 1 ? "var(--c3)" : "#C9D9E4"};margin-top:2px"></div>
                ${i < steps.length - 1 ? `<div style="width:2px;height:34px;background:#E6EFF5;margin:0 auto"></div>` : ""}
              </div>
              <div><div style="font-weight:700;font-size:14px">${s[0]}</div><div style="color:var(--ink-2);font-size:12.5px;margin-top:2px">${s[1]}</div><div style="color:#A7B9C8;font-size:11px;margin-top:2px">${s[2]}</div></div>
            </div>`).join("")}
        </div>
        <button class="btn ghost block" data-close="1" style="margin-top:6px">${t("close")}</button>
      </div>`;
  }

  function openAvatarSheet() {
    const avatars = ["😎", "🦁", "🐱", "🐻", "🦊", "🐶", "🐰", "🐼", "🐨", "🐺", "🌸", "🎀"];
    $("#overlay").hidden = false;
    $("#sheet").hidden = false;
    $("#sheet").innerHTML = `
      <div class="sheet-handle"></div>
      <div style="font-size:17px;font-weight:800;margin-bottom:10px">${t("chooseAvatar")}</div>
      <div class="sheet-item" data-avatarfile="gallery"><div class="sheet-ico">🖼</div><div><div class="sheet-title">${state.lang === "zh" ? "从相册选择" : "Choose from album"}</div><div class="sheet-sub">${state.lang === "zh" ? "选择本地照片作为头像" : "Pick a local photo"}</div></div></div>
      <div class="sheet-item" data-avatarfile="capture"><div class="sheet-ico">📷</div><div><div class="sheet-title">${state.lang === "zh" ? "拍照" : "Take a photo"}</div><div class="sheet-sub">${state.lang === "zh" ? "使用相机现拍一张" : "Use camera to take one"}</div></div></div>
      <div class="form-label">${state.lang === "zh" ? "或选择默认头像" : "Or pick a default avatar"}</div>
      <div class="feed" style="grid-template-columns:repeat(4,1fr)">
        ${avatars.map((a) => `<div class="avatar" style="width:58px;height:58px;font-size:28px;margin:0 auto;background:linear-gradient(135deg,#38D7EA,#1478C9);cursor:pointer" data-avatar="${a}">${a}</div>`).join("")}
      </div>`;
  }

  function closeOverlays() {
    $("#overlay").hidden = true;
    $("#sheet").hidden = true;
    $("#modal").hidden = true;
  }

  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.hidden = true; }, 2200);
  }

  function notify(type) {
    if (type === "sound" && state.notifSound) {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.type = "sine"; o.frequency.value = 880;
        g.gain.value = 0.08;
        o.start(); o.stop(ctx.currentTime + 0.16);
      } catch (e) {}
    }
    if (type === "vibrate" && state.notifVibrate && navigator.vibrate) navigator.vibrate([80, 40, 80]);
  }

  function startOnboarding() {
    $("#overlay").hidden = false;
    $("#modal").hidden = false;
    $("#modal").innerHTML = `
      <div class="modal-box">
        <div style="text-align:center;font-size:44px">🐟</div>
        <div class="modal-title">${t("welcomeTitle")}</div>
        <div class="modal-sub">${t("welcomeSub")}</div>
        <button class="btn primary block" style="margin-top:18px" data-start="1">${t("start")}</button>
      </div>`;
  }

  function showPermStep() {
    const step = state.permStep;
    if (step === 0) {
      $("#modal").innerHTML = `
        <div class="modal-box">
          <div style="text-align:center;font-size:42px">📍</div>
          <div class="modal-title">${t("permLocTitle")}</div>
          <div class="modal-sub">${t("permLocSub")}</div>
          <div class="modal-actions" style="flex-direction:column">
            <button class="btn primary block" data-perm="loc" data-permval="while">${t("allowWhile")}</button>
            <button class="btn ghost block" data-perm="loc" data-permval="once">${t("allowOnce")}</button>
            <button class="btn ghost block" data-perm="loc" data-permval="deny">${t("dontAllow")}</button>
          </div>
        </div>`;
    } else if (step === 1) {
      $("#modal").innerHTML = `
        <div class="modal-box">
          <div style="text-align:center;font-size:42px">🔔</div>
          <div class="modal-title">${t("permPushTitle")}</div>
          <div class="modal-sub">${t("permPushSub")}</div>
          <div class="modal-actions">
            <button class="btn ghost" data-perm="push" data-permval="deny">${t("dontAllow")}</button>
            <button class="btn primary" data-perm="push" data-permval="allow">${t("allow")}</button>
          </div>
        </div>`;
    } else if (step === 2) {
      $("#modal").innerHTML = `
        <div class="modal-box">
          <div style="text-align:center;font-size:42px">🧭</div>
          <div class="modal-title">${t("permTrackTitle")}</div>
          <div class="modal-sub">${t("permTrackSub")}</div>
          <div class="modal-actions">
            <button class="btn ghost" data-perm="track" data-permval="ask">${t("askNotTrack")}</button>
            <button class="btn primary" data-perm="track" data-permval="allow">${t("allow")}</button>
          </div>
        </div>`;
    } else if (step === 3) {
      $("#modal").innerHTML = `
        <div class="modal-box">
          <div style="text-align:center;font-size:38px">🐟</div>
          <div class="modal-title">Yardly</div>
          <div class="modal-sub">${state.lang === "zh" ? "登录后开始买卖" : "Log in to start buying and selling"}</div>
          <div class="seg" style="margin-top:14px">
            <span class="on" data-authtab="login">${state.lang === "zh" ? "登录" : "Log in"}</span>
            <span data-authtab="register">${state.lang === "zh" ? "注册" : "Sign up"}</span>
          </div>
          <div class="form-label">${state.lang === "zh" ? "邮箱" : "Email"}</div>
          <input class="input" id="authEmail" placeholder="name@example.com">
          <div class="form-label">${state.lang === "zh" ? "密码" : "Password"}</div>
          <input class="input" id="authPwd" type="password" placeholder="••••••••">
          <button class="btn primary block" style="margin-top:16px" data-authgo="1">${state.lang === "zh" ? "进入 Yardly" : "Continue"}</button>
          <div style="display:flex;gap:10px;margin-top:12px">
            <button class="btn ghost" style="flex:1"> Apple</button>
            <button class="btn ghost" style="flex:1"> Google</button>
          </div>
          <div class="modal-sub" style="margin-top:10px">${state.lang === "zh" ? "支持 QQ 邮箱、Gmail、Outlook 等邮箱" : "Works with QQ Mail, Gmail, Outlook and more"}</div>
        </div>`;
    } else {
      state.onboarded = true;
      closeOverlays();
      if (state.perms.push === "allow") { notify("sound"); notify("vibrate"); }
      render();
    }
  }

  function switchLang(lang) {
    state.lang = lang;
    $("#langToggle").textContent = lang === "zh" ? "EN" : "中文";
    render();
  }

  document.addEventListener("click", (e) => {
    const start = e.target.closest("[data-start]");
    if (start) { state.permStep = 0; showPermStep(); return; }

    const authtab = e.target.closest("[data-authtab]");
    if (authtab) {
      document.querySelectorAll("[data-authtab]").forEach((x) => x.classList.remove("on"));
      authtab.classList.add("on");
      return;
    }
    const authgo = e.target.closest("[data-authgo]");
    if (authgo) { state.permStep = 4; showPermStep(); return; }

    const permBtn = e.target.closest("[data-perm]");
    if (permBtn && !permBtn.dataset.permval) {
      const p = permBtn.dataset.perm;
      if (p === "sound") { state.notifSound = !state.notifSound; if (state.notifSound) notify("sound"); render(); return; }
      if (p === "vibrate") { state.notifVibrate = !state.notifVibrate; if (state.notifVibrate) notify("vibrate"); render(); return; }
      if (p === "loc") { state.permStep = 0; showPermStep(); return; }
      if (p === "track") { state.permStep = 2; showPermStep(); return; }
    }
    if (permBtn && permBtn.dataset.permval) {
      const p = permBtn.dataset.perm;
      state.perms[p] = permBtn.dataset.permval;
      state.permStep++;
      if (p === "loc") toast("📍 " + (permBtn.dataset.permval === "deny" ? t("dontAllow") : t("allow")));
      if (p === "push" && permBtn.dataset.permval === "allow") { notify("sound"); notify("vibrate"); }
      showPermStep();
      return;
    }

    const avatar = e.target.closest("[data-avatar]");
    if (avatar) { state.profile.avatar = avatar.dataset.avatar; closeOverlays(); if (state.view === "profile") render(); return; }

    const avatarFile = e.target.closest("[data-avatarfile]");
    if (avatarFile) {
      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = "image/*";
      if (avatarFile.dataset.avatarfile === "capture") inp.setAttribute("capture", "user");
      inp.onchange = () => {
        const f = inp.files && inp.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          state.profile.avatar = r.result;
          closeOverlays();
          if (state.view === "profile") render();
          else toast("✓ " + t("saved"));
        };
        r.readAsDataURL(f);
      };
      inp.click();
      return;
    }

    const gender = e.target.closest("[data-gender]");
    if (gender) {
      state.profile.gender = gender.dataset.gender;
      document.querySelectorAll("[data-gender]").forEach((g) => g.classList.remove("on"));
      gender.classList.add("on");
      return;
    }

    const nav = e.target.closest("[data-nav]");
    if (nav) {
      const key = nav.dataset.nav;
      if (key === "publish") { openPublishSheet(); return; }
      state.tab = key;
      state.view = "main";
      render();
      return;
    }

    const itemCardEl = e.target.closest("[data-item]");
    if (itemCardEl) {
      state.itemId = Number(itemCardEl.dataset.item);
      state.history = [state.itemId].concat(state.history.filter((x) => x !== state.itemId)).slice(0, 12);
      state.view = "detail";
      render();
      return;
    }

    const convEl = e.target.closest("[data-conv]");
    if (convEl) { state.convId = Number(convEl.dataset.conv); state.view = "chat"; render(); return; }

    const convAct = e.target.closest("[data-convact]");
    if (convAct) {
      if (convAct.dataset.convact === "pin") toast("📌 " + (state.lang === "zh" ? "已置顶" : "Pinned"));
      if (convAct.dataset.convact === "mute") toast("🔕 " + (state.lang === "zh" ? "已免打扰" : "Muted"));
      return;
    }

    const wantme = e.target.closest("[data-wantme]");
    if (wantme) { toast("💬 " + t("wantMe")); return; }

    const sort = e.target.closest("[data-sort]");
    if (sort) { state.homeFilter.sort = sort.dataset.sort; state.tab = "home"; state.view = "main"; render(); return; }

    const wantcat = e.target.closest("[data-wantcat]");
    if (wantcat) { state.wantFilter.cat = wantcat.dataset.wantcat; render(); return; }

    const collectsub = e.target.closest("[data-collectsub]");
    if (collectsub) { state.collectFilter = collectsub.dataset.collectsub; render(); return; }

    const searchChip = e.target.closest("[data-search]");
    if (searchChip) { state.query = searchChip.dataset.search; renderSearch(); return; }

    const catOpen = e.target.closest("[data-catopen]");
    if (catOpen) { state.view = "categories"; render(); return; }

    const catGroup = e.target.closest("[data-catgroup]");
    if (catGroup) { state.catGroup = Number(catGroup.dataset.catgroup); render(); return; }

    const subcat = e.target.closest("[data-subcat]");
    if (subcat) { toast("🏷 " + subcat.dataset.subcat.replace(":", " · ")); return; }

    const fcat = e.target.closest("[data-fcat]");
    if (fcat) { state.homeFilter.cat = fcat.dataset.fcat; openFilterSheet(); return; }
    const fcond = e.target.closest("[data-fcond]");
    if (fcond) { const c = Number(fcond.dataset.fcond); const arr = state.homeFilter.conds; const idx = arr.indexOf(c); if (idx >= 0) arr.splice(idx, 1); else arr.push(c); openFilterSheet(); return; }
    const fship = e.target.closest("[data-fship]");
    if (fship) { state.homeFilter.ship = fship.dataset.fship; openFilterSheet(); return; }
    const fbrand = e.target.closest("[data-fbrand]");
    if (fbrand) { state.homeFilter.brand = fbrand.dataset.fbrand; openFilterSheet(); return; }
    const ffree = e.target.closest("[data-ffree]");
    if (ffree) { state.homeFilter.freeShip = !state.homeFilter.freeShip; openFilterSheet(); return; }
    const finspect = e.target.closest("[data-finspect]");
    if (finspect) { state.homeFilter.inspect = !state.homeFilter.inspect; openFilterSheet(); return; }
    const fcredit = e.target.closest("[data-fcredit]");
    if (fcredit) { state.homeFilter.credit = fcredit.dataset.fcredit; openFilterSheet(); return; }
    const fregion = e.target.closest("[data-fregion]");
    if (fregion) { state.homeFilter.region = fregion.dataset.fregion; openFilterSheet(); return; }

    const act = e.target.closest("[data-act]");
    if (act) {
      const a = act.dataset.act;
      if (a === "back") { state.view = "main"; render(); return; }
      if (a === "settings") { state.view = "settings"; render(); return; }
      if (a === "editProfile") { state.view = "profile"; render(); return; }
      if (a === "pickAvatar") { openAvatarSheet(); return; }
      if (a === "searchFocus") { state.query = ""; state.view = "search"; render(); return; }
      if (a === "imgSearch") { toast("📷 " + t("imgSearch")); return; }
      if (a === "voiceSearch") { toast("🎙️ " + t("voiceSearch")); return; }
      if (a === "clearHistory") { toast("✓ " + t("clear")); return; }
      if (a === "voiceDesc") { notify("sound"); toast("🎤 " + (state.lang === "zh" ? "语音描述（演示）" : "Voice description (demo)")); return; }
      if (a === "draft") { closeOverlays(); toast("✓ " + (state.lang === "zh" ? "已存草稿" : "Draft saved")); return; }
      if (a === "saveProfile") {
        const name = $("#pfName").value.trim();
        const bio = $("#pfBio").value.trim();
        const loc = $("#pfLoc").value.trim();
        if (name) state.profile.name = name;
        if (bio) { if (state.lang === "zh") state.profile.bio_zh = bio; else state.profile.bio_en = bio; }
        if (loc) { if (state.lang === "zh") state.profile.loc_zh = loc; else state.profile.loc_en = loc; }
        toast("✓ " + t("saved"));
        return;
      }
      if (a === "postWant") { openPublishForm("want"); return; }
      if (a === "openFilter") { openFilterSheet(); return; }
      if (a === "applyFilter") {
        const mn = $("#fMin") ? $("#fMin").value.trim() : "";
        const mx = $("#fMax") ? $("#fMax").value.trim() : "";
        state.homeFilter.min = mn; state.homeFilter.max = mx;
        closeOverlays(); state.tab = "home"; state.view = "main"; render(); return;
      }
      if (a === "resetFilter") {
        state.homeFilter = { cat: "all", min: "", max: "", conds: [], ship: "all", brand: "all", freeShip: false, inspect: false, credit: "all", region: "all", sort: "default" };
        closeOverlays(); state.tab = "home"; state.view = "main"; render(); return;
      }
      if (a === "fav") { notify("vibrate"); toast("✓ " + t("favorite")); return; }
      if (a === "wantIt") { state.convId = 1; state.view = "chat"; render(); return; }
      if (a === "respond") { openPublishForm("sell"); return; }
      if (a === "buy") { openOrderModal(state.itemId); return; }
      if (a === "offer") { openOfferModal(state.itemId); return; }
      if (a === "follow") { state.following = !state.following; toast(state.following ? "✓ " + (state.lang === "zh" ? "已关注" : "Followed") : (state.lang === "zh" ? "已取消关注" : "Unfollowed")); if (state.view === "shop" || state.view === "detail") render(); return; }
      if (a === "followReview") { openReviewModal("YD20261228009"); return; }
      if (a === "inspect") { openInspectModal(state.itemId); return; }
      if (a === "aftersale") { openAftersaleModal(); return; }
      if (a === "shop") { state.view = "shop"; render(); return; }
    }

    const offerSubmit = e.target.closest("[data-offersubmit]");
    if (offerSubmit) { closeOverlays(); notify("sound"); toast("✓ " + (state.lang === "zh" ? "出价已发送，等待卖家回复" : "Offer sent, waiting for seller")); return; }

    const inspectGo = e.target.closest("[data-inspectgo]");
    if (inspectGo) { closeOverlays(); toast("✓ " + (state.lang === "zh" ? "已提交验货申请" : "Inspection requested")); return; }

    const aftersale = e.target.closest("[data-aftersale]");
    if (aftersale) {
      closeOverlays();
      toast("✓ " + (state.lang === "zh" ? "售后申请已提交，进入协商" : "Request submitted, entering negotiation"));
      return;
    }

    const track = e.target.closest("[data-track]");
    if (track) { openTrackingModal(track.dataset.track); return; }

    const ship = e.target.closest("[data-ship]");
    if (ship) { toast("✓ " + t(ship.dataset.ship === "ship" ? "shipTo" : "pickupAt")); }

    const pay = e.target.closest("[data-pay]");
    if (pay) {
      closeOverlays();
      const item = itemById(Number(pay.dataset.pay));
      state.orders.unshift({ id: "YD" + Date.now(), itemId: item.id, status: "waitShip", time: state.lang === "zh" ? "刚刚" : "Just now" });
      notify("sound"); notify("vibrate");
      toast("✓ " + t("orderPlaced"));
      state.view = "orders";
      render();
      return;
    }

    const submit = e.target.closest("[data-submit]");
    if (submit) { closeOverlays(); notify("sound"); toast("✓ " + t("submitted")); return; }

    const review = e.target.closest("[data-review]");
    if (review) { closeOverlays(); toast("✓ " + t("reviewDone")); return; }

    const row = e.target.closest("[data-row]");
    if (row) {
      const r = row.dataset.row;
      if (r === "orders") { state.view = "orders"; render(); return; }
      if (r === "fav") { state.view = "fav"; render(); return; }
      if (r === "settings") { state.view = "settings"; render(); return; }
      if (r === "history") { state.view = "history"; render(); return; }
      if (r === "reviews") { state.view = "reviews"; render(); return; }
      if (r === "verify") { state.view = "verify"; render(); return; }
      if (r === "lang") { switchLang(state.lang === "zh" ? "en" : "zh"); return; }
      if (r === "wantTab" || r === "serviceTab") { state.tab = "want"; state.view = "main"; render(); return; }
      if (r === "brand") { toast("🏷 " + t("brandAuth")); return; }
      if (r === "help") { toast("💬 " + t("help")); return; }
      if (r === "agreement") { toast("🛡 " + t("agreement")); return; }
    }

    const publish = e.target.closest("[data-publish]");
    if (publish) { openPublishForm(publish.dataset.publish); return; }

    const orderBtn = e.target.closest("[data-order]");
    if (orderBtn) {
      const status = orderBtn.dataset.status;
      if (status === "waitShip") { orderBtn.dataset.status = "waitRecv"; toast("✓ " + t("shipped")); render(); return; }
      if (status === "waitRecv") { orderBtn.dataset.status = "waitReview"; toast("✓ " + t("done")); render(); return; }
      if (status === "waitReview") { openReviewModal(orderBtn.dataset.order); return; }
      return;
    }

    const seg = e.target.closest("[data-oseg]");
    if (seg) {
      document.querySelectorAll("[data-oseg]").forEach((s) => s.classList.remove("on"));
      seg.classList.add("on");
      return;
    }

    const msgSeg = e.target.closest("[data-msgseg]");
    if (msgSeg) {
      document.querySelectorAll("[data-msgseg]").forEach((s) => s.classList.remove("on"));
      msgSeg.classList.add("on");
      return;
    }

    const close = e.target.closest("[data-close]");
    if (close) { closeOverlays(); return; }

    const quick = e.target.closest(".quick span");
    if (quick) { const input = $("#chatText"); if (input) { input.value = quick.textContent; input.focus(); } return; }

    const send = e.target.closest("#chatSend");
    if (send) {
      const input = $("#chatText");
      if (input && input.value.trim()) {
        const body = $("#content");
        const b = document.createElement("div");
        b.className = "bubble out";
        b.textContent = input.value.trim();
        const quickEl = body.querySelector(".quick");
        body.insertBefore(b, quickEl);
        input.value = "";
        setTimeout(() => {
          const reply = document.createElement("div");
          reply.className = "bubble in";
          reply.textContent = state.lang === "zh" ? "好的，我看到了，再聊" : "Got it, let's keep talking";
          body.insertBefore(reply, quickEl);
          notify("sound"); notify("vibrate");
        }, 700);
      }
    }

    const voice = e.target.closest("#chatVoice");
    if (voice) {
      const body = $("#content");
      const quickEl = body.querySelector(".quick");
      const b = document.createElement("div");
      b.className = "bubble out";
      b.innerHTML = "🎤 0:03";
      body.insertBefore(b, quickEl);
      notify("sound");
      toast("🎤 " + (state.lang === "zh" ? "语音消息已发送" : "Voice message sent"));
      return;
    }

    const imgBtn = e.target.closest("#chatImage");
    if (imgBtn) {
      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = "image/*";
      inp.onchange = () => {
        const f = inp.files && inp.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          const body = $("#content");
          const quickEl = body.querySelector(".quick");
          const b = document.createElement("div");
          b.className = "bubble out";
          b.innerHTML = `<img src="${r.result}" style="width:150px;border-radius:10px;display:block">`;
          body.insertBefore(b, quickEl);
          notify("sound");
        };
        r.readAsDataURL(f);
      };
      inp.click();
      return;
    }

    const tag = e.target.closest(".tag-pick span");
    if (tag) { tag.classList.toggle("on"); }

    if (e.target.id === "overlay") { closeOverlays(); }
  });

  $("#langToggle").addEventListener("click", () => switchLang(state.lang === "zh" ? "en" : "zh"));

  function fitPhone() {
    const w = window.visualViewport ? window.visualViewport.width : window.innerWidth;
    const h = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    const mobile = w < 700 || ("ontouchstart" in window && w < 980);
    if (mobile) {
      document.body.classList.add("mobile");
      const scale = Math.min(w / 392, h / 812);
      document.documentElement.style.setProperty("--scale", scale.toFixed(4));
    } else {
      document.body.classList.remove("mobile");
      const scale = Math.min(1, (w - 24) / 392, (h - 96) / 812);
      document.documentElement.style.setProperty("--scale", Math.max(0.35, scale).toFixed(3));
    }
  }
  window.addEventListener("resize", fitPhone);
  if (window.visualViewport) window.visualViewport.addEventListener("resize", fitPhone);
  fitPhone();

  render();
  startOnboarding();
})();
