// src/stores/news.js
import { defineStore } from "pinia";

export const useNewsStore = defineStore("news", {
  state: () => ({
    bannerUrl:
      "https://i.pinimg.com/736x/fa/79/7c/fa797cd360d7db33a4a700eb161602b2.jpg",

    // ✅ News 的四個 tabs（對應你剛剛的 router）
    tabs: [
      {
        key: "overview",
        label: "總覽",
        to: "/news/overview",
        routeName: "NewsOverview",
      },
      {
        key: "media",
        label: "媒體報導",
        to: "/news/media",
        routeName: "NewsMedia",
      },
      {
        key: "events",
        label: "活動消息",
        to: "/news/events",
        routeName: "NewsEvents",
      },
      {
        key: "articles",
        label: "文章專欄",
        to: "/news/articles",
        routeName: "NewsArticles",
      },
    ],

    items: [
      /* =========================
       * overview（9）
       * ========================= */
      {
        id: "ov-001",
        categoryKey: "overview",
        title: "年度成果總覽",
        desc: "彙整近期重要公告、活動與文章，快速掌握最新動態…",
        coverUrl: "https://images.unsplash.com/photo-1529421308418-eab98863cee4?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 21",
      },
      {
        id: "ov-002",
        categoryKey: "overview",
        title: "智慧建築年度關鍵數據回顧",
        desc: "以數據視角回顧年度成效，洞察智慧化成果與趨勢…",
        coverUrl: "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 18",
      },
      {
        id: "ov-003",
        categoryKey: "overview",
        title: "平台服務里程碑整理",
        desc: "整理產品功能與服務的重要里程碑，快速理解演進脈絡…",
        coverUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 15",
      },
      {
        id: "ov-004",
        categoryKey: "overview",
        title: "年度專案成果精選",
        desc: "精選年度代表性專案，呈現實際導入與營運成效…",
        coverUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 12",
      },
      {
        id: "ov-005",
        categoryKey: "overview",
        title: "跨部門協作成果總覽",
        desc: "回顧跨部門協作模式，提升效率與決策品質…",
        coverUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 10",
      },
      {
        id: "ov-006",
        categoryKey: "overview",
        title: "客戶導入成效摘要",
        desc: "彙整客戶導入後的實際效益與回饋重點…",
        coverUrl: "https://i.pinimg.com/736x/a7/7d/01/a77d01446c98333f60daa07dcd618a72.jpg",
        date: "2025. 10. 08",
      },
      {
        id: "ov-007",
        categoryKey: "overview",
        title: "智慧化應用場域總覽",
        desc: "快速了解智慧建築應用於不同場域的整體概況…",
        coverUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 05",
      },
      {
        id: "ov-008",
        categoryKey: "overview",
        title: "年度策略方向摘要",
        desc: "整理年度策略規劃，掌握發展主軸與重點方向…",
        coverUrl: "https://images.unsplash.com/photo-1521790797524-b2497295b8a0?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 02",
      },
      {
        id: "ov-009",
        categoryKey: "overview",
        title: "年度回顧與展望",
        desc: "回顧年度成果並展望下一階段發展藍圖…",
        coverUrl: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 09. 30",
      },

      /* =========================
       * media（9）
       * ========================= */
      {
        id: "md-001",
        categoryKey: "media",
        title: "媒體報導：智慧建築應用案例",
        desc: "媒體專訪與專題報導，分享智慧化管理帶來的效益…",
        coverUrl: "https://images.unsplash.com/photo-1496307653780-42ee777d4833?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 20",
      },
      {
        id: "md-002",
        categoryKey: "media",
        title: "專訪：智慧管理如何提升營運效率",
        desc: "深入訪談企業導入智慧系統後的實際經驗…",
        coverUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 18",
      },
      {
        id: "md-003",
        categoryKey: "media",
        title: "產業觀點：智慧建築趨勢解析",
        desc: "從產業角度解析智慧建築的未來發展方向…",
        coverUrl: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 15",
      },
      {
        id: "md-004",
        categoryKey: "media",
        title: "媒體專題：數據驅動的管理革新",
        desc: "探討數據如何成為智慧管理的核心關鍵…",
        coverUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 13",
      },
      {
        id: "md-005",
        categoryKey: "media",
        title: "新聞報導：企業導入智慧系統實例",
        desc: "實際案例分享，呈現導入前後的差異與成果…",
        coverUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 10",
      },
      {
        id: "md-006",
        categoryKey: "media",
        title: "產業媒體：永續與智慧並進",
        desc: "探討永續發展與智慧建築的結合趨勢…",
        coverUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 08",
      },
      {
        id: "md-007",
        categoryKey: "media",
        title: "媒體觀察：智慧城市新樣貌",
        desc: "從城市層級看智慧建築帶來的改變…",
        coverUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 05",
      },
      {
        id: "md-008",
        categoryKey: "media",
        title: "專題報導：智慧化管理的實戰經驗",
        desc: "彙整多方觀點，分享導入與落地經驗…",
        coverUrl: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 02",
      },
      {
        id: "md-009",
        categoryKey: "media",
        title: "媒體焦點：智慧建築案例精選",
        desc: "精選多個智慧建築應用案例一次看…",
        coverUrl: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 09. 30",
      },

      /* =========================
       * events（9）
       * ========================= */
      {
        id: "ev-001",
        categoryKey: "events",
        title: "活動消息：研討會與展會資訊",
        desc: "最新活動與報名資訊，掌握議程、時間與參與方式…",
        coverUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 17",
      },
      {
        id: "ev-002",
        categoryKey: "events",
        title: "智慧建築技術研討會",
        desc: "聚焦最新技術與實務案例的專業研討活動…",
        coverUrl: "https://images.unsplash.com/photo-1503428593586-e225b39bddfe?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 15",
      },
      {
        id: "ev-003",
        categoryKey: "events",
        title: "產業交流會：智慧城市應用",
        desc: "促進產業交流，分享城市智慧化經驗…",
        coverUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 12",
      },
      {
        id: "ev-004",
        categoryKey: "events",
        title: "線上說明會：平台功能導覽",
        desc: "線上介紹平台功能與實際操作重點…",
        coverUrl: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 10",
      },
      {
        id: "ev-005",
        categoryKey: "events",
        title: "年度成果發表會",
        desc: "公開展示年度成果與未來發展方向…",
        coverUrl: "https://i.pinimg.com/736x/f7/01/7b/f7017b23d40521570fc1383527f44c13.jpg",
        date: "2025. 10. 08",
      },
      {
        id: "ev-006",
        categoryKey: "events",
        title: "產業論壇：智慧與永續",
        desc: "探討智慧技術與永續發展的整合可能…",
        coverUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 05",
      },
      {
        id: "ev-007",
        categoryKey: "events",
        title: "實務工作坊：系統導入經驗",
        desc: "以實務角度分享系統導入流程與注意事項…",
        coverUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 03",
      },
      {
        id: "ev-008",
        categoryKey: "events",
        title: "展會資訊：智慧建築展",
        desc: "彙整展會亮點與參觀重點資訊…",
        coverUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 01",
      },
      {
        id: "ev-009",
        categoryKey: "events",
        title: "分享會：智慧管理實例",
        desc: "邀請實務講者分享導入經驗與成果…",
        coverUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 09. 29",
      },

      /* =========================
       * articles（9）
       * ========================= */
      {
        id: "ar-001",
        categoryKey: "articles",
        title: "文章專欄：減碳與永續趨勢",
        desc: "整理政策、技術與案例觀點，提供可落地的實務建議…",
        coverUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 16",
      },
      {
        id: "ar-002",
        categoryKey: "articles",
        title: "專欄：智慧建築的實務挑戰",
        desc: "從實務角度解析智慧建築導入的常見問題…",
        coverUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 14",
      },
      {
        id: "ar-003",
        categoryKey: "articles",
        title: "觀點文章：數據驅動決策",
        desc: "探討數據如何協助企業做出更精準的決策…",
        coverUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 12",
      },
      {
        id: "ar-004",
        categoryKey: "articles",
        title: "專欄：智慧化管理案例解析",
        desc: "解析實際案例，拆解成功導入的關鍵因素…",
        coverUrl: "https://images.unsplash.com/photo-1529421308418-eab98863cee4?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 10",
      },
      {
        id: "ar-005",
        categoryKey: "articles",
        title: "文章：智慧建築與永續發展",
        desc: "說明智慧建築如何支援永續目標的實踐…",
        coverUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 08",
      },
      {
        id: "ar-006",
        categoryKey: "articles",
        title: "技術觀點：平台架構設計",
        desc: "從架構層面解析智慧平台的設計思維…",
        coverUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 06",
      },
      {
        id: "ar-007",
        categoryKey: "articles",
        title: "專欄：智慧城市應用場景",
        desc: "介紹智慧城市中常見的建築應用場景…",
        coverUrl: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 04",
      },
      {
        id: "ar-008",
        categoryKey: "articles",
        title: "文章：導入智慧系統的關鍵步驟",
        desc: "整理導入流程，協助企業降低導入風險…",
        coverUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 10. 02",
      },
      {
        id: "ar-009",
        categoryKey: "articles",
        title: "專題：智慧建築未來展望",
        desc: "從趨勢角度展望智慧建築的下一步發展…",
        coverUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
        date: "2025. 09. 30",
      },
    ],

  }),

  getters: {
    // ✅ 用 routeName 找 tab（給 Tabbar 判斷 active 用）
    getTabByRouteName: (state) => (routeName) => {
      return state.tabs.find((t) => t.routeName === routeName) || null;
    },

    // ✅ 用 categoryKey 找列表（給 ListView 用）
    getItemsByCategoryKey: (state) => (categoryKey) => {
      const key = categoryKey || "overview";
      return state.items.filter((x) => x.categoryKey === key);
    },
  },
});
