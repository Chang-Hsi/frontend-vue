// src/stores/case.js
import { defineStore } from "pinia";

export const useCaseStore = defineStore("case", {
  state: () => ({
    bannerUrl:
      "https://i.pinimg.com/736x/fa/79/7c/fa797cd360d7db33a4a700eb161602b2.jpg",

    tabs: [
      {
        key: "facility-management",
        label: "物業管理",
        to: "/cases/facility-management",
        routeName: "CasesFacilityManagement",
      },
      {
        key: "smart-building-ems",
        label: "智慧建築＆能源管理",
        to: "/cases/smart-building-ems",
        routeName: "CasesSmartBuildingEms",
      },
      {
        key: "smart-house",
        label: "智慧住宅＆其他應用",
        to: "/cases/smart-house",
        routeName: "CasesSmartHouse",
      },
      {
        key: "digital-twins",
        label: "數位雙生",
        to: "/cases/digital-twins",
        routeName: "CasesDigitalTwins",
      },
    ],

    items: [
      /* =========================
       * facility-management（9）
       * ========================= */
      {
        id: "fm-001",
        categoryKey: "facility-management",
        title: "新壽樓管智慧物業管理平台",
        desc: "整合物業日常營運流程，透過數據儀表板提升管理效率與決策品質…",
        coverUrl: "https://images.unsplash.com/photo-1529421308418-eab98863cee4?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "fm-002",
        categoryKey: "facility-management",
        title: "富邦物業管理平台建置案",
        desc: "導入標準化物業管理模組，涵蓋報修、巡檢與帳務管理…",
        coverUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "fm-003",
        categoryKey: "facility-management",
        title: "台北市公有市場智慧物業系統",
        desc: "針對大型公有市場，建置跨單位協作的智慧物業平台…",
        coverUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "fm-004",
        categoryKey: "facility-management",
        title: "醫療院所物業管理整合案",
        desc: "協助醫療院所整合設施維運流程，確保營運穩定與安全…",
        coverUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "fm-005",
        categoryKey: "facility-management",
        title: "企業總部大樓物業管理系統",
        desc: "導入企業級物業管理架構，提升跨部門協作與管理透明度…",
        coverUrl: "https://i.pinimg.com/736x/d1/67/91/d1679158330b9d168799b853a6043ed7.jpg",
      },
      {
        id: "fm-006",
        categoryKey: "facility-management",
        title: "能源園區物業營運平台",
        desc: "結合設備管理與人員調度，打造高效率的園區物業系統…",
        coverUrl: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "fm-007",
        categoryKey: "facility-management",
        title: "商辦大樓智慧物業方案",
        desc: "以模組化設計快速導入商辦大樓日常物業管理流程…",
        coverUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "fm-008",
        categoryKey: "facility-management",
        title: "大型社區物業管理平台",
        desc: "整合社區公告、報修與公共設施管理，提升住戶體驗…",
        coverUrl: "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "fm-009",
        categoryKey: "facility-management",
        title: "工業廠辦物業管理系統",
        desc: "針對工業場域需求，強化設備巡檢與異常通報機制…",
        coverUrl: "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=1200&q=80",
      },

      /* =========================
       * smart-building-ems（9）
       * ========================= */
      {
        id: "ems-001",
        categoryKey: "smart-building-ems",
        title: "智慧建築能源管理示範案 A",
        desc: "整合空調、照明與用電數據，建立即時能耗監控機制…",
        coverUrl: "https://images.unsplash.com/photo-1496307653780-42ee777d4833?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "ems-002",
        categoryKey: "smart-building-ems",
        title: "智慧建築能源管理示範案 B",
        desc: "透過用電分析與排程策略，優化建築能源使用效率…",
        coverUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "ems-003",
        categoryKey: "smart-building-ems",
        title: "企業園區能源管理平台",
        desc: "集中監控多棟建築能源使用狀態，降低整體能耗…",
        coverUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "ems-004",
        categoryKey: "smart-building-ems",
        title: "商辦大樓節能管理系統",
        desc: "結合即時數據與歷史分析，協助管理者制定節能策略…",
        coverUrl: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "ems-005",
        categoryKey: "smart-building-ems",
        title: "醫療院所能源監控平台",
        desc: "確保醫療設備穩定運作，同時有效控管能源消耗…",
        coverUrl: "https://i.pinimg.com/736x/4e/5a/b0/4e5ab0f2d15063156332de4c0204a8aa.jpg",
      },
      {
        id: "ems-006",
        categoryKey: "smart-building-ems",
        title: "校園智慧能源管理系統",
        desc: "針對校園多棟建築，提供集中式能源監控與分析…",
        coverUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "ems-007",
        categoryKey: "smart-building-ems",
        title: "工業廠房能源管理解決方案",
        desc: "即時掌握生產設備用電狀況，降低非必要能耗…",
        coverUrl: "https://i.pinimg.com/1200x/1d/ab/1b/1dab1b7ad701c16333bb13cd43ae876a.jpg",
      },
      {
        id: "ems-008",
        categoryKey: "smart-building-ems",
        title: "政府機關節能管理平台",
        desc: "協助政府單位落實節能政策與能源透明化管理…",
        coverUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "ems-009",
        categoryKey: "smart-building-ems",
        title: "大型場館能源監測系統",
        desc: "因應高用電需求，提供即時告警與分析機制…",
        coverUrl: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1200&q=80",
      },

      /* =========================
       * smart-house（9）
       * ========================= */
      {
        id: "sh-001",
        categoryKey: "smart-house",
        title: "智慧住宅整合應用示範案 A",
        desc: "整合門禁、照明與設備控制，打造便利安全的居住環境…",
        coverUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "sh-002",
        categoryKey: "smart-house",
        title: "智慧住宅整合應用示範案 B",
        desc: "以住戶體驗為核心，提供行動化的住宅管理操作…",
        coverUrl: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "sh-003",
        categoryKey: "smart-house",
        title: "社區型智慧住宅系統",
        desc: "整合公共設施與住戶端設備，提升社區管理效率…",
        coverUrl: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "sh-004",
        categoryKey: "smart-house",
        title: "高端住宅智慧控制方案",
        desc: "針對高端住宅需求，提供客製化智慧家庭系統…",
        coverUrl: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "sh-005",
        categoryKey: "smart-house",
        title: "租賃住宅智慧管理平台",
        desc: "協助租賃管理者即時掌握設備與住戶狀態…",
        coverUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "sh-006",
        categoryKey: "smart-house",
        title: "智慧住宅能源整合應用",
        desc: "結合家庭能源監控與設備管理，降低居家能耗…",
        coverUrl: "https://i.pinimg.com/736x/09/d2/72/09d2729ee63217d8c3ae9c7d2acc2154.jpg",
      },
      {
        id: "sh-007",
        categoryKey: "smart-house",
        title: "智慧公寓管理系統",
        desc: "提供公寓管理者與住戶雙向互動的管理平台…",
        coverUrl: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "sh-008",
        categoryKey: "smart-house",
        title: "智慧住宅安全整合方案",
        desc: "整合監控、門禁與警報系統，提升住宅安全性…",
        coverUrl: "https://images.unsplash.com/photo-1495433324511-bf8e92934d90?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "sh-009",
        categoryKey: "smart-house",
        title: "智慧家庭雲端管理平台",
        desc: "透過雲端服務集中管理家庭設備與使用情境…",
        coverUrl: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
      },

      /* =========================
       * digital-twins（9）
       * ========================= */
      {
        id: "dt-001",
        categoryKey: "digital-twins",
        title: "數位雙生展示案 A",
        desc: "以 3D 視覺化呈現建築運作狀態，提升管理決策效率…",
        coverUrl: "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "dt-002",
        categoryKey: "digital-twins",
        title: "數位雙生展示案 B",
        desc: "整合多系統資料源，建立即時互動的管理視圖…",
        coverUrl: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "dt-003",
        categoryKey: "digital-twins",
        title: "園區數位雙生管理平台",
        desc: "即時掌握園區設備與事件狀態，支援決策分析…",
        coverUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "dt-004",
        categoryKey: "digital-twins",
        title: "智慧城市數位雙生應用",
        desc: "透過數位模型模擬城市運作情境，輔助政策規劃…",
        coverUrl: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "dt-005",
        categoryKey: "digital-twins",
        title: "大型建築數位雙生系統",
        desc: "整合 BIM 與即時數據，呈現完整建築生命週期…",
        coverUrl: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "dt-006",
        categoryKey: "digital-twins",
        title: "工業場域數位雙生平台",
        desc: "即時監控生產設備，模擬異常情境與改善方案…",
        coverUrl: "https://i.pinimg.com/1200x/16/65/94/166594f250e3936afa12d0f820de8409.jpg",
      },
      {
        id: "dt-007",
        categoryKey: "digital-twins",
        title: "能源設施數位雙生展示",
        desc: "結合能源數據與 3D 模型，提升設施管理效率…",
        coverUrl: "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "dt-008",
        categoryKey: "digital-twins",
        title: "智慧廠房數位雙生應用",
        desc: "協助管理者即時掌握產線狀態與效能指標…",
        coverUrl: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1200&q=80",
      },
      {
        id: "dt-009",
        categoryKey: "digital-twins",
        title: "跨系統數位雙生整合平台",
        desc: "整合多來源資料，建立統一的視覺化管理介面…",
        coverUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
      },
    ]


  }),

  getters: {
    getTabByRouteName: (state) => (routeName) => {
      return state.tabs.find((t) => t.routeName === routeName) || null;
    },

    getItemsByCategoryKey: (state) => (categoryKey) => {
      const key = categoryKey || "facility-management";
      return state.items.filter((x) => x.categoryKey === key);
    },
  },
});
