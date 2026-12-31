(function () {
  "use strict";

  const RATE = 7.2;

  const I18N = {
    zh: {
      navHome: "首页", navCity: "同城", navPublish: "发布", navWant: "求购", navMsg: "消息", navMe: "我的",
      search: "搜索商品、求购、服务", hot: "热门", nearby: "附近", latest: "最新",
      forYou: "猜你喜欢", wants: "求购精选", services: "服务与定制", all: "全部", watch: "手表", digital: "数码", secondhand: "二手", want2: "求购", service2: "服务",
      localTitle: "同城好物", localSub: "本地自提 · 见面交易更放心", mapTip: "开启定位后，展示你附近的商品和自提点",
      wantTitle: "求购广场", wantSub: "发布你的需求，让卖家来找你", budget: "预算", wantMe: "我也要",
      msgTitle: "消息", sysNotice: "系统通知",
      meTitle: "我的", credit: "信用分", goodRate: "好评率", verified: "已验证", brandStore: "品牌店",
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
      chatInput: "输入消息…", quick1: "还在吗？", quick2: "最低多少？", quick3: "能包邮吗？", send: "发送",
      orderTabs: ["全部", "待发货", "待收货", "待评价"], shipBtn: "去发货", confirmBtn: "确认收货", reviewBtn: "去评价",
      reviewTitle: "评价本次交易", reviewSub: "给 TA 打个分，帮助更多人", submitReview: "提交评价", reviewDone: "评价成功，感谢你的反馈",
      settingsTitle: "设置", lang: "语言 / Language", langVal: "中文 · 人民币", currency: "货币跟随语言", currencySub: "中文显示人民币，英文显示美元",
      notifSound: "消息铃声", notifVibrate: "消息震动", notifSoundSub: "新消息播放提示音", notifVibrateSub: "新消息震动提醒",
      locPerm: "定位权限", locPermSub: "用于同城和附近商品", trackPerm: "活动追踪权限", trackPermSub: "广告与归因（暂未启用）",
      pushPerm: "推送通知", pushPermSub: "聊天与交易状态提醒", permission: "权限与隐私",
      locAskTitle: "允许 Yardly 使用定位？", locAskSub: "用于展示附近商品、本地自提和发布位置。", allow: "允许", later: "暂不",
      pushAskTitle: "开启通知提醒？", pushAskSub: "新消息和订单状态会通过铃声加震动提醒你。", open: "开启",
      reviewTags: ["描述相符", "卖家耐心", "发货快", "包装好"],
      orderNo: "订单号", paid: "已托管", shipped: "已发货", done: "已完成", waitShip: "待发货", waitRecv: "待收货", waitReview: "待评价"
    },
    en: {
      navHome: "Home", navCity: "Nearby", navPublish: "Sell", navWant: "Wanted", navMsg: "Chats", navMe: "Me",
      search: "Search items, wants, services", hot: "Hot", nearby: "Nearby", latest: "New",
      forYou: "For you", wants: "Wanted picks", services: "Services & custom", all: "All", watch: "Watches", digital: "Electronics", secondhand: "Pre-owned", want2: "Wanted", service2: "Services",
      localTitle: "Nearby finds", localSub: "Local pickup · meet safely", mapTip: "Turn on location to see items and pickup spots near you",
      wantTitle: "Wanted", wantSub: "Post what you need, let sellers find you", budget: "Budget", wantMe: "I want one",
      msgTitle: "Chats", sysNotice: "System notice",
      meTitle: "Me", credit: "Credit", goodRate: "Positive", verified: "Verified", brandStore: "Brand store",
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
      chatInput: "Type a message…", quick1: "Still available?", quick2: "Best price?", quick3: "Free shipping?", send: "Send",
      orderTabs: ["All", "To ship", "To receive", "To review"], shipBtn: "Ship", confirmBtn: "Confirm", reviewBtn: "Review",
      reviewTitle: "Rate this order", reviewSub: "Rate the other party to help the community", submitReview: "Submit review", reviewDone: "Thanks for your review",
      settingsTitle: "Settings", lang: "Language", langVal: "English · USD", currency: "Currency follows language", currencySub: "Chinese shows CNY, English shows USD",
      notifSound: "Message sound", notifVibrate: "Message vibration", notifSoundSub: "Play a sound for new messages", notifVibrateSub: "Vibrate for new messages",
      locPerm: "Location", locPermSub: "Used for nearby items", trackPerm: "Tracking", trackPermSub: "Ads & attribution (off for now)",
      pushPerm: "Notifications", pushPermSub: "Chat and order alerts", permission: "Permissions & privacy",
      locAskTitle: "Allow Yardly to use your location?", locAskSub: "Used to show nearby items, local pickup and your listing location.", allow: "Allow", later: "Not now",
      pushAskTitle: "Turn on notifications?", pushAskSub: "New messages and order updates will ring and vibrate.", open: "Turn on",
      reviewTags: ["As described", "Patient seller", "Fast shipping", "Great packing"],
      orderNo: "Order", paid: "Escrowed", shipped: "Shipped", done: "Completed", waitShip: "To ship", waitRecv: "To receive", waitReview: "To review"
    }
  };

  const ITEMS = [
    { id: 1, type: "goods", emoji: "⌚", bg: "linear-gradient(135deg,#37D3E8,#1478C9)", title_zh: "男士机械腕表 蓝盘钢带 轻微使用", title_en: "Men's automatic watch, blue dial, steel band", desc_zh: "自用一年，走时正常，表带轻微佩戴痕迹，盒证齐全，支持专柜验货后自提。", desc_en: "Owned for a year, keeps great time, light wear on the band. Full box and papers. In-person pickup after inspection.", price: 3200, orig: 4800, cond: 3, loc_zh: "San Francisco, CA", loc_en: "San Francisco, CA", dist: "2.4 km", browse: 1286, seller: { name: "Leo", emoji: "🦁", color: "#35B8D6", verified: true, brand: true, score: 4.9, sold: 36 } },
    { id: 2, type: "goods", emoji: "📱", bg: "linear-gradient(135deg,#63C9E8,#1B8ED0)", title_zh: "旗舰智能手机 256G 深空黑", title_en: "Flagship smartphone 256GB, midnight black", desc_zh: "九成新，屏幕无划痕，电池健康 92%，原装充电器，支持同城自提或包邮。", desc_en: "Like new, no scratches, 92% battery health, original charger. Pickup or free shipping.", price: 720, orig: 1099, cond: 2, loc_zh: "Los Angeles, CA", loc_en: "Los Angeles, CA", dist: "12 km", browse: 3412, seller: { name: "Mia", emoji: "🐱", color: "#7A9BE0", verified: true, brand: false, score: 4.8, sold: 12 } },
    { id: 3, type: "goods", emoji: "📷", bg: "linear-gradient(135deg,#7ED6E5,#2AA0D6)", title_zh: "复古胶片相机 带原装皮套", title_en: "Vintage film camera with leather case", desc_zh: "功能正常，快门清脆，镜头通透无霉，适合入门和收藏，可走验货服务。", desc_en: "Fully working, crisp shutter, clean lens. Great for beginners or collectors. Inspection available.", price: 180, orig: 320, cond: 3, loc_zh: "New York, NY", loc_en: "New York, NY", dist: "5 km", browse: 866, seller: { name: "Sam", emoji: "🐻", color: "#58B7A6", verified: true, brand: false, score: 4.7, sold: 9 } },
    { id: 4, type: "goods", emoji: "🎮", bg: "linear-gradient(135deg,#5AC8E8,#1676C9)", title_zh: "游戏主机 1TB 双手柄套装", title_en: "Gaming console 1TB with two controllers", desc_zh: "重度游戏后闲置，主机和手柄均正常，带三张实体游戏，本地自提优先。", desc_en: "Barely used, console and controllers work great, includes three physical games. Local pickup preferred.", price: 420, orig: 650, cond: 2, loc_zh: "Seattle, WA", loc_en: "Seattle, WA", dist: "8 km", browse: 2204, seller: { name: "Ava", emoji: "🦊", color: "#E08A9E", verified: true, brand: false, score: 4.9, sold: 21 } },
    { id: 5, type: "want", emoji: "🔍", bg: "linear-gradient(135deg,#EAFBFF,#BFEAF7)", title_zh: "收一块 42mm 机械表，预算内都可聊", title_en: "Looking for a 42mm automatic watch, flexible budget", desc_zh: "想要蓝盘或黑盘，成色好一点，支持自提或走验货，有合适的带图报价。", desc_en: "Blue or black dial, good condition. Pickup or inspection service. Send offers with photos.", budget: [1500, 3500], loc_zh: "San Francisco, CA", loc_en: "San Francisco, CA", browse: 534, seller: { name: "Ethan", emoji: "🐶", color: "#E0A35A", verified: true, brand: false, score: 4.6, sold: 3 } },
    { id: 6, type: "want", emoji: "🖥️", bg: "linear-gradient(135deg,#EAFBFF,#BFEAF7)", title_zh: "求一个 27 寸 2K 显示器", title_en: "Looking for a 27\" 2K monitor", desc_zh: "要求无坏点、接口正常，最好能本地自提，预算 120 美元以内。", desc_en: "No dead pixels, working ports. Local pickup preferred, under $120.", budget: [80, 120], loc_zh: "San Jose, CA", loc_en: "San Jose, CA", browse: 312, seller: { name: "Ethan", emoji: "🐶", color: "#E0A35A", verified: true, brand: false, score: 4.6, sold: 3 } },
    { id: 7, type: "service", emoji: "🎭", bg: "linear-gradient(135deg,#C7F0F8,#48B8D8)", title_zh: "COS 道具与盔甲定制 全手工", title_en: "Handmade cosplay props & armor commission", desc_zh: "接武器、盔甲、饰品定制，可来图估价，工期 2–4 周，支持进度照片。", desc_en: "Weapons, armor and props. Quote by reference. 2–4 week turnaround with progress photos.", price: 150, cond: 1, loc_zh: "Online", loc_en: "Online", browse: 942, seller: { name: "Kiki", emoji: "🎀", color: "#D98AB4", verified: true, brand: false, score: 5.0, sold: 68 } },
    { id: 8, type: "service", emoji: "👜", bg: "linear-gradient(135deg,#C7F0F8,#48B8D8)", title_zh: "手工皮具修复与保养", title_en: "Handmade leather repair & care", desc_zh: "皮包、皮带、表带修复上色，先看图估价，工期约一周。", desc_en: "Bags, belts and straps repair & recoloring. Quote by photo, about one week.", price: 60, cond: 1, loc_zh: "Chicago, IL", loc_en: "Chicago, IL", browse: 410, seller: { name: "Owen", emoji: "🦉", color: "#5B9BD5", verified: true, brand: false, score: 4.8, sold: 15 } },
    { id: 9, type: "goods", emoji: "🧸", bg: "linear-gradient(135deg,#8FDCF0,#2D9BD2)", title_zh: "限定手办 全新未拆", title_en: "Limited figure, brand new sealed", desc_zh: "官方正品，全新未拆，原盒保存，可提供购买凭证。", desc_en: "Official, brand new sealed, original box, proof of purchase available.", price: 260, orig: 320, cond: 1, loc_zh: "Boston, MA", loc_en: "Boston, MA", dist: "3 km", browse: 1560, seller: { name: "Yuna", emoji: "🐰", color: "#D8A0E0", verified: true, brand: false, score: 4.9, sold: 44 } },
    { id: 10, type: "goods", emoji: "🚲", bg: "linear-gradient(135deg,#67CBE8,#1680C9)", title_zh: "折叠自行车 九成新 通勤首选", title_en: "Folding bike, 90% new, great for commute", desc_zh: "骑行不到三个月，刹车和变速正常，支持本地自提试骑。", desc_en: "Ridden under three months, brakes and gears work well. Local pickup and test ride.", price: 190, orig: 360, cond: 2, loc_zh: "Portland, OR", loc_en: "Portland, OR", dist: "6 km", browse: 788, seller: { name: "Noah", emoji: "🐨", color: "#58B7A6", verified: true, brand: false, score: 4.7, sold: 8 } }
  ];

  const CONVS = [
    { id: 1, name: "Leo", emoji: "🦁", color: "#35B8D6", itemId: 1, unread: 2, time: "10:24", last_zh: "可以，我周末有空，自提点见", last_en: "Sure, free this weekend, see you at the pickup spot", msgs: [] },
    { id: 2, name: "Mia", emoji: "🐱", color: "#7A9BE0", itemId: 2, unread: 0, time: "09:02", last_zh: "已发货，注意查收", last_en: "Shipped, please check tracking", msgs: [] },
    { id: 3, name: "Sam", emoji: "🐻", color: "#58B7A6", itemId: 3, unread: 1, time: "昨天", last_zh: "镜头没有霉点，可以小刀", last_en: "No fungus on the lens, open to offers", msgs: [] }
  ];

  const state = {
    lang: "zh",
    tab: "home",
    view: "main",
    itemId: null,
    convId: null,
    orders: [
      { id: "YD20261231001", itemId: 2, status: "waitShip", time: "今天 09:12" },
      { id: "YD20261230004", itemId: 4, status: "waitRecv", time: "12-30 18:40" },
      { id: "YD20261228009", itemId: 10, status: "waitReview", time: "12-28 11:03" }
    ],
    notifSound: true,
    notifVibrate: true,
    locAsked: false,
    pushAsked: false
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

  function itemById(id) { return ITEMS.find((i) => i.id === id); }
  function convById(id) { return CONVS.find((c) => c.id === id); }

  function badgeHtml(item) {
    if (item.type === "want") return `<span class="badge want">${t("want2")}</span>`;
    if (item.type === "service") return `<span class="badge brand">${t("service2")}</span>`;
    return "";
  }

  function sellerBadges(s) {
    let h = "";
    if (s.brand) h += `<span class="badge brand">🏷 ${t("brandStore")}</span>`;
    if (s.verified) h += `<span class="badge verified">✓ ${t("verified")}</span>`;
    return h;
  }

  function itemCard(item) {
    const title = state.lang === "zh" ? item.title_zh : item.title_en;
    const p = item.type === "want" ? `${t("budget")} ${price(item.budget[0], { withCur: false })}–${price(item.budget[1])}` : price(item.price);
    const cls = item.type === "want" ? "item-card want-card" : "item-card";
    return `
      <div class="${cls}" data-item="${item.id}">
        <div class="item-img" style="background:${item.bg}">${item.emoji}${badgeHtml(item)}</div>
        <div class="item-body">
          <div class="item-title">${esc(title)}</div>
          <div class="item-price">${item.type === "want" ? p : `<span class="cur">${state.lang === "zh" ? "¥" : "$"}</span>${esc(p.replace(/[¥$]/g, ""))}`}</div>
          <div class="item-meta"><span>${esc(state.lang === "zh" ? item.loc_zh : item.loc_en)}</span><span>${item.dist || item.browse + " " + t("browse")}</span></div>
        </div>
      </div>`;
  }

  function renderStatusbar() {
    $("#statusbar").innerHTML = `
      <span>9:41</span>
      <span class="sb-right">📶 <span>5G</span> 🔋 100%</span>`;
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
      if (n.publish) {
        return `<div class="nav-publish"><button class="publish-btn" data-nav="publish">＋</button></div>`;
      }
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
    renderNav();
    if (state.tab === "home") renderHome();
    else if (state.tab === "city") renderCity();
    else if (state.tab === "want") renderWant();
    else if (state.tab === "msg") renderMsg();
    else if (state.tab === "me") renderMe();
  }

  function renderHome() {
    renderHeader("Yardly", { right: `<span style="font-size:18px">🔔</span>` });
    const goods = ITEMS.filter((i) => i.type === "goods");
    const wants = ITEMS.filter((i) => i.type === "want");
    const services = ITEMS.filter((i) => i.type === "service");
    $("#content").innerHTML = `
      <div class="searchbar">🔍 <span><b>${t("search")}</b></span></div>
      <div class="chips">
        ${["all", "watch", "digital", "secondhand", "want2", "service2"].map((c, i) => `<span class="pchip ${i === 0 ? "active" : ""}" data-chip="${c}">${t(c)}</span>`).join("")}
      </div>
      <div class="section-title">${t("forYou")} <span>${t("latest")} ›</span></div>
      <div class="feed">${goods.slice(0, 4).map(itemCard).join("")}</div>
      <div class="section-title">${t("wants")} <span>›</span></div>
      <div class="feed">${wants.map(itemCard).join("")}</div>
      <div class="section-title">${t("services")} <span>›</span></div>
      <div class="feed">${services.map(itemCard).join("")}</div>`;
  }

  function renderCity() {
    renderHeader(t("localTitle"), { back: false });
    $("#content").innerHTML = `
      <div class="searchbar">📍 <span><b>${state.lang === "zh" ? "旧金山 · 5 km 内" : "San Francisco · within 5 km"}</b></span></div>
      <div class="card" style="margin-top:12px;background:linear-gradient(135deg,#EAFBFF,#C7EEF8);border:0;min-height:150px;display:grid;place-items:center;text-align:center">
        <div><div style="font-size:38px">🗺️</div><div style="font-weight:700;margin-top:6px">${t("mapTip")}</div><div style="color:var(--ink-2);font-size:12px;margin-top:4px">${t("localSub")}</div></div>
      </div>
      <div class="section-title">${t("localTitle")} <span>›</span></div>
      <div class="feed">${ITEMS.filter((i) => i.type === "goods").slice(0, 6).map(itemCard).join("")}</div>`;
  }

  function renderWant() {
    renderHeader(t("wantTitle"), { right: `<div class="header-icon" data-act="postWant">＋</div>` });
    const wants = ITEMS.filter((i) => i.type === "want");
    $("#content").innerHTML = `
      <div class="card" style="margin-top:8px;background:linear-gradient(135deg,#F2FBFF,#E3F7FD);border:1px dashed #6ED8EA;font-size:13px;color:var(--ink-2)">${t("wantSub")}</div>
      <div class="section-title">${t("wantTitle")}</div>
      <div class="feed" style="grid-template-columns:1fr">${wants.map(itemCard).join("")}</div>`;
  }

  function renderMsg() {
    renderHeader(t("msgTitle"));
    $("#content").innerHTML = `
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
        <div class="avatar" style="width:56px;height:56px;font-size:26px;background:linear-gradient(135deg,#38D7EA,#1478C9)">😎</div>
        <div style="flex:1">
          <div style="font-weight:800;font-size:16px">Alex Chen</div>
          <div style="display:flex;gap:6px;margin-top:5px">${sellerBadges({ verified: true, brand: true })}</div>
          <div style="color:var(--ink-2);font-size:12px;margin-top:5px">${t("credit")} 4.9 · ${t("goodRate")} 98% · ${t("sold")} 12</div>
        </div>
      </div>
      <div class="section-title">${t("orders")}</div>
      <div class="card">
        ${[
          ["📦", t("orders"), "", "orders"],
          ["⭐", t("fav"), "", "fav"],
          ["🔍", t("myWant"), "", "wantTab"],
          ["🎭", t("myService"), "", "serviceTab"],
          ["🏷", t("brandAuth"), t("brandStore"), "brand"],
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
        ${item.type === "want" ? `<button class="btn primary" data-act="respond">${t("wantMe")}</button>` : `<button class="btn primary" data-act="buy">${t("buyNow")}</button>`}
      </div>`;
    $("#content").innerHTML = `
      <div class="hero" style="background:${item.bg}">${item.emoji}<div class="dots"><span class="dot on"></span><span class="dot"></span><span class="dot"></span></div></div>
      <div style="padding:12px 2px 0">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
          <div class="detail-price">${item.type === "want" ? `${t("budget")} ${price(item.budget[0], { withCur: false })}–${price(item.budget[1])}` : price(item.price)}${item.orig && item.type === "goods" ? `<small>${price(item.orig)}</small>` : ""}</div>
        </div>
        <div style="font-size:16px;font-weight:700;margin-top:8px;line-height:1.45">${esc(title)}</div>
        <div class="kv">${condLabel ? `<span>${t("condition")} · ${condLabel}</span>` : ""}<span>${t("location")} · ${esc(loc)}</span><span>${t("browse")} ${item.browse}</span></div>
        <div class="card">
          <div class="seller-row" data-act="shop">
            <div class="avatar" style="background:${item.seller.color}">${item.seller.emoji}</div>
            <div style="flex:1">
              <div class="seller-name">${item.seller.name} ${sellerBadges(item.seller)}</div>
              <div class="seller-sub">${t("credit")} ${item.seller.score} · ${t("sold")} ${item.seller.sold}</div>
            </div>
            <button class="btn ghost" style="padding:8px 12px">+</button>
          </div>
        </div>
        <div class="section-title">${state.lang === "zh" ? "商品描述" : "Description"}</div>
        <div class="desc">${esc(desc)}</div>
        <div class="card" style="margin-top:14px;font-size:12px;color:var(--ink-2)">
          🛡 Yardly 担保交易 · 确认收货后放款${item.type === "goods" ? " · 高价值商品支持平台验货" : ""}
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
      { dir: "out", text: state.lang === "zh" ? "最低多少？" : "What's your best price?" },
      { dir: "in", text: state.lang === "zh" ? "可以小刀，你开个价" : "Open to offers, make me an offer" }
    ];
    $("#content").innerHTML = `
      <div class="chat-body">
        ${item ? `<div class="product-mini" data-item="${item.id}"><div class="thumb" style="background:${item.bg}">${item.emoji}</div><div style="flex:1;min-width:0"><div style="font-weight:700;font-size:13px">${esc(title)}</div><div style="color:var(--c3);font-weight:800;margin-top:3px">${price(item.price)}</div></div></div>` : ""}
        ${msgs.map((m) => `<div class="bubble ${m.dir === "sys" ? "sys" : m.dir}">${m.text}</div>`).join("")}
      </div>
      <div style="height:8px"></div>`;
    const input = document.createElement("div");
    input.className = "chat-input";
    input.innerHTML = `<input id="chatText" placeholder="${t("chatInput")}"><button class="send" id="chatSend">➤</button>`;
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
            ${o.status === "waitRecv" ? `<div class="row-sub" style="margin-top:8px;color:var(--c3);font-weight:700;cursor:pointer" data-track="${o.id}">📦 ${state.lang === "zh" ? "查看物流" : "Track package"} ›</div>` : ""}
            <button class="btn primary block" style="margin-top:10px" data-order="${o.id}" data-status="${status}">${t(btn)}</button>
          </div>`;
        }).join("")}
      </div>`;
  }

  function renderFav() {
    renderHeader(t("fav"), { back: true });
    $("#content").innerHTML = `<div class="section-title">${t("fav")}</div><div class="feed">${ITEMS.slice(0, 6).map(itemCard).join("")}</div>`;
  }

  function renderSettings() {
    renderHeader(t("settingsTitle"), { back: true });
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
        <div class="row" data-perm="loc"><div class="row-left"><div class="row-ico">📍</div><div><div class="row-main">${t("locPerm")}</div><div class="row-sub">${t("locPermSub")}</div></div></div><div class="row-right">已允许</div></div>
        <div class="row" data-perm="track"><div class="row-left"><div class="row-ico">🧭</div><div><div class="row-main">${t("trackPerm")}</div><div class="row-sub">${t("trackPermSub")}</div></div></div><div class="row-right">未启用</div></div>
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
        ${isService ? `<div class="form-label">${t("duration")}</div><input class="input" placeholder="${state.lang === "zh" ? "约 2–4 周" : "2–4 weeks"}">` : ""}
        <button class="btn primary block" style="margin-top:18px" data-submit="${kind}">${t("submit")}</button>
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

  function openReviewModal(orderId) {
    closeOverlays();
    $("#overlay").hidden = false;
    $("#modal").hidden = false;
    $("#modal").innerHTML = `
      <div class="modal-box">
        <div class="modal-title">${t("reviewTitle")}</div>
        <div class="modal-sub">${t("reviewSub")}</div>
        <div class="stars" style="text-align:center;margin-top:14px">★★★★★</div>
        <div class="tag-pick">${t("reviewTags").map((x) => `<span>${x}</span>`).join("")}</div>
        <textarea class="textarea" style="margin-top:14px" placeholder="${state.lang === "zh" ? "写下你的评价…" : "Write a review…"}"></textarea>
        <button class="btn primary block" style="margin-top:14px" data-review="${orderId}">${t("submitReview")}</button>
      </div>`;
  }

  function openTrackingModal(orderId) {
    closeOverlays();
    $("#overlay").hidden = false;
    $("#modal").hidden = false;
    const stepsZh = [
      ["已揽收", "USPS 已取件", "12-30 16:20"],
      ["运输中", "到达旧金山分拣中心", "12-30 22:40"],
      ["派送中", "快递员正在派送", "12-31 08:05"],
      ["待签收", "预计今天送达，请留意签收", "12-31 14:00"]
    ];
    const stepsEn = [
      ["Picked up", "USPS picked up the package", "12-30 16:20"],
      ["In transit", "Arrived at San Francisco facility", "12-30 22:40"],
      ["Out for delivery", "Courier is delivering", "12-31 08:05"],
      ["Arriving", "Expected today, please sign for it", "12-31 14:00"]
    ];
    const steps = state.lang === "zh" ? stepsZh : stepsEn;
    $("#modal").innerHTML = `
      <div class="modal-box">
        <div class="modal-title">${state.lang === "zh" ? "物流轨迹" : "Tracking"}</div>
        <div class="modal-sub">USPS · ${orderId}</div>
        <div style="margin-top:16px">
          ${steps.map((s, i) => `
            <div style="display:flex;gap:12px;padding-bottom:16px;position:relative">
              <div style="text-align:center">
                <div style="width:14px;height:14px;border-radius:50%;background:${i === steps.length - 1 ? "var(--c3)" : "#C9D9E4"};margin-top:2px"></div>
                ${i < steps.length - 1 ? `<div style="width:2px;height:34px;background:#E6EFF5;margin:0 auto"></div>` : ""}
              </div>
              <div>
                <div style="font-weight:700;font-size:14px">${s[0]}</div>
                <div style="color:var(--ink-2);font-size:12.5px;margin-top:2px">${s[1]}</div>
                <div style="color:#A7B9C8;font-size:11px;margin-top:2px">${s[2]}</div>
              </div>
            </div>`).join("")}
        </div>
        <button class="btn ghost block" data-close="1" style="margin-top:6px">${state.lang === "zh" ? "关闭" : "Close"}</button>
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
    if (type === "vibrate" && state.notifVibrate && navigator.vibrate) {
      navigator.vibrate([80, 40, 80]);
    }
  }

  function askLocation() {
    if (state.locAsked) return;
    state.locAsked = true;
    $("#overlay").hidden = false;
    $("#modal").hidden = false;
    $("#modal").innerHTML = `
      <div class="modal-box">
        <div style="text-align:center;font-size:42px">📍</div>
        <div class="modal-title">${t("locAskTitle")}</div>
        <div class="modal-sub">${t("locAskSub")}</div>
        <div class="modal-actions">
          <button class="btn ghost" data-close="1">${t("later")}</button>
          <button class="btn primary" data-allow-loc="1">${t("allow")}</button>
        </div>
      </div>`;
  }

  function askPush() {
    if (state.pushAsked) return;
    state.pushAsked = true;
    $("#overlay").hidden = false;
    $("#modal").hidden = false;
    $("#modal").innerHTML = `
      <div class="modal-box">
        <div style="text-align:center;font-size:42px">🔔</div>
        <div class="modal-title">${t("pushAskTitle")}</div>
        <div class="modal-sub">${t("pushAskSub")}</div>
        <div class="modal-actions">
          <button class="btn ghost" data-close="1">${t("later")}</button>
          <button class="btn primary" data-allow-push="1">${t("open")}</button>
        </div>
      </div>`;
  }

  function switchLang(lang) {
    state.lang = lang;
    $("#langToggle").textContent = lang === "zh" ? "EN" : "中文";
    render();
  }

  document.addEventListener("click", (e) => {
    const nav = e.target.closest("[data-nav]");
    if (nav) {
      const key = nav.dataset.nav;
      if (key === "publish") { openPublishSheet(); return; }
      state.tab = key;
      state.view = "main";
      if (key === "city") askLocation();
      if (key === "msg") askPush();
      render();
      return;
    }

    const itemCardEl = e.target.closest("[data-item]");
    if (itemCardEl) {
      state.itemId = Number(itemCardEl.dataset.item);
      state.view = "detail";
      render();
      return;
    }

    const convEl = e.target.closest("[data-conv]");
    if (convEl) {
      state.convId = Number(convEl.dataset.conv);
      state.view = "chat";
      render();
      return;
    }

    const act = e.target.closest("[data-act]");
    if (act) {
      const a = act.dataset.act;
      if (a === "back") { state.view = "main"; render(); return; }
      if (a === "settings") { state.view = "settings"; render(); return; }
      if (a === "postWant") { openPublishForm("want"); return; }
      if (a === "fav") { notify("vibrate"); toast("✓ " + t("favorite")); return; }
      if (a === "wantIt") { state.convId = 1; state.view = "chat"; render(); return; }
      if (a === "respond") { openPublishForm("sell"); return; }
      if (a === "buy") { openOrderModal(state.itemId); return; }
      if (a === "shop") { state.view = "shop"; render(); return; }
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
    if (submit) {
      closeOverlays();
      notify("sound");
      toast("✓ " + t("submitted"));
      return;
    }

    const review = e.target.closest("[data-review]");
    if (review) {
      closeOverlays();
      toast("✓ " + t("reviewDone"));
      return;
    }

    const row = e.target.closest("[data-row]");
    if (row) {
      const r = row.dataset.row;
      if (r === "orders") { state.view = "orders"; render(); return; }
      if (r === "fav") { state.view = "fav"; render(); return; }
      if (r === "settings") { state.view = "settings"; render(); return; }
      if (r === "lang") { switchLang(state.lang === "zh" ? "en" : "zh"); return; }
      if (r === "wantTab" || r === "serviceTab") { state.tab = "want"; state.view = "main"; render(); return; }
      if (r === "brand") { toast("🏷 " + t("brandAuth")); return; }
      if (r === "help") { toast("💬 " + t("help")); return; }
      if (r === "agreement") { toast("🛡 " + t("agreement")); return; }
    }

    const perm = e.target.closest("[data-perm]");
    if (perm) {
      const p = perm.dataset.perm;
      if (p === "sound") { state.notifSound = !state.notifSound; notify(state.notifSound ? "sound" : "none"); render(); return; }
      if (p === "vibrate") { state.notifVibrate = !state.notifVibrate; if (state.notifVibrate) notify("vibrate"); render(); return; }
      if (p === "loc") { askLocation(); return; }
      if (p === "track") { toast("🧭 " + t("trackPermSub")); return; }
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

    const chip = e.target.closest("[data-chip]");
    if (chip) {
      document.querySelectorAll("[data-chip]").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      return;
    }

    const seg = e.target.closest("[data-oseg]");
    if (seg) {
      document.querySelectorAll("[data-oseg]").forEach((s) => s.classList.remove("on"));
      seg.classList.add("on");
      return;
    }

    const close = e.target.closest("[data-close]");
    if (close) { closeOverlays(); return; }

    const allowLoc = e.target.closest("[data-allow-loc]");
    if (allowLoc) { closeOverlays(); toast("📍 " + t("allow")); return; }

    const allowPush = e.target.closest("[data-allow-push]");
    if (allowPush) { closeOverlays(); notify("sound"); notify("vibrate"); toast("🔔 " + t("open")); return; }

    const quick = e.target.closest(".quick span");
    if (quick) {
      const input = $("#chatText");
      if (input) { input.value = quick.textContent; input.focus(); }
      return;
    }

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

    const tag = e.target.closest(".tag-pick span");
    if (tag) { tag.classList.toggle("on"); }

    const overlay = e.target.id === "overlay";
    if (overlay) { closeOverlays(); }
  });

  $("#langToggle").addEventListener("click", () => switchLang(state.lang === "zh" ? "en" : "zh"));

  render();
})();
