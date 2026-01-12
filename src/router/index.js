// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/order",
    name: "Order",
    component: () => import("@/views/OrderView.vue"),
    meta: { title: "訂購", layout: "order" },
  },
  {
    path: "/order/:id",
    name: "OrderDetail",
    component: () => import("@/views/OrderDetailView.vue"),
    meta: { title: "訂購", layout: "order" },
  },


  {
    path: "/",
    name: "Home",
    component: () => import("@/views/HomeView.vue"),
    meta: { title: "首頁" },
  },

  {
    path: "/about",
    name: "About",
    component: () => import("@/views/AboutView.vue"),
    meta: { title: "關於我們" },
  },
  {
    path: "/organization",
    name: "Organization",
    component: () => import("@/views/OrganizationView.vue"),
    meta: { title: "組織架構" },
  },
  {
    path: "/awards",
    name: "Awards",
    component: () => import("@/views/AwardsView.vue"),
    meta: { title: "獲獎與專利" },
  },

  {
    path: "/solutions",
    name: "Solutions",
    redirect: "/solutions/smart-building",
  },
  {
    path: "/solutions/smart-building",
    name: "SolutionSmartBuilding",
    component: () => import("@/views/SmartBuildingView.vue"),
    meta: { title: "智慧建築" },
  },
  {
    path: "/solutions/smart-energy",
    name: "SolutionSmartEnergy",
    component: () => import("@/views/SmartEnergyView.vue"),
    meta: { title: "智慧能源管理" },
  },
  {
    path: "/solutions/carbon",
    name: "SolutionCarbon",
    component: () => import("@/views/CarbonView.vue"),
    meta: { title: "一站式碳管理" },
  },
  {
    path: "/solutions/carbon/ghg-inventory",
    name: "SolutionGHGInventory",
    component: () => import("@/views/GhgInventoryView.vue"),
    meta: { title: "溫室氣體盤查" },
  },
  {
    path: "/solutions/carbon/cfv",
    name: "SolutionCFV",
    component: () => import("@/views/CfvView.vue"),
    meta: { title: "產品碳足跡盤查" },
  },
  {
    path: "/solutions/digital-twins",
    name: "SolutionDigitalTwins",
    component: () => import("@/views/DigitalTwinsView.vue"),
    meta: { title: "數位雙生" },
  },
  {
    path: "/solutions/smart-fm",
    name: "SolutionSmartFM",
    component: () => import("@/views/SmartFMView.vue"),
    meta: { title: "智慧物業管理" },
  },
  {
    path: "/solutions/building-management-platform",
    name: "SolutionBuildingManagementPlatform",
    component: () => import("@/views/BuildingManagementPlatformView.vue"),
    meta: { title: "智慧樓管平台" },
  },
  {
    path: "/solutions/industrial-park",
    name: "SolutionIndustrialPark",
    component: () => import("@/views/IndustrialParkView.vue"),
    meta: { title: "智慧園區管理" },
  },
  {
    path: "/solutions/industrial-park/road-excavation",
    name: "SolutionRoadExcavation",
    component: () => import("@/views/RoadExcavationView.vue"),
    meta: { title: "道路挖掘管理" },
  },
  {
    path: "/solutions/industrial-park/operations",
    name: "SolutionOperations",
    component: () => import("@/views/OperationsView.vue"),
    meta: { title: "園區營運管理" },
  },
  {
    path: "/solutions/cloud-services",
    name: "SolutionCloudServices",
    component: () => import("@/views/CloudServicesView.vue"),
    meta: { title: "雲端服務" },
  },
  // 實積成果頁
  {
    path: "/cases",
    name: "Cases",
    component: () => import("@/views/cases/CasesLayoutView.vue"),
    redirect: "/cases/facility-management",
    children: [
      {
        path: "facility-management",
        name: "CasesFacilityManagement",
        component: () => import("@/views/cases/CasesCategoryListView.vue"),
        meta: {
          title: "實績成果｜物業管理",
          tabLabel: "物業管理",
          categoryKey: "facility-management",
        },
      },
      {
        path: "smart-building-ems",
        name: "CasesSmartBuildingEms",
        component: () => import("@/views/cases/CasesCategoryListView.vue"),
        meta: {
          title: "實績成果｜智慧建築&能源管理",
          tabLabel: "智慧建築＆能源管理",
          categoryKey: "smart-building-ems",
        },
      },
      {
        path: "smart-house",
        name: "CasesSmartHouse",
        component: () => import("@/views/cases/CasesCategoryListView.vue"),
        meta: {
          title: "實績成果｜智慧住宅&其他應用",
          tabLabel: "智慧住宅＆其他應用",
          categoryKey: "smart-house",
        },
      },
      {
        path: "digital-twins",
        name: "CasesDigitalTwins",
        component: () => import("@/views/cases/CasesCategoryListView.vue"),
        meta: {
          title: "實績成果｜數位雙生",
          tabLabel: "數位雙生",
          categoryKey: "digital-twins",
        },
      },
    ],
  },

  // 最新消息頁
  {
    path: "/news",
    name: "News",
    component: () => import("@/views/news/NewsLayoutView.vue"),
    redirect: "/news/overview",
    meta: { title: "最新消息" },
    children: [
      {
        path: "overview",
        name: "NewsOverview",
        component: () => import("@/views/news/NewsCategoryListView.vue"),
        meta: {
          title: "最新消息｜總覽",
          tabLabel: "總覽",
          categoryKey: "overview",
        },
      },
      {
        path: "media",
        name: "NewsMedia",
        component: () => import("@/views/news/NewsCategoryListView.vue"),
        meta: {
          title: "最新消息｜媒體報導",
          tabLabel: "媒體報導",
          categoryKey: "media",
        },
      },
      {
        path: "events",
        name: "NewsEvents",
        component: () => import("@/views/news/NewsCategoryListView.vue"),
        meta: {
          title: "最新消息｜活動消息",
          tabLabel: "活動消息",
          categoryKey: "events",
        },
      },
      {
        path: "articles",
        name: "NewsArticles",
        component: () => import("@/views/news/NewsCategoryListView.vue"),
        meta: {
          title: "最新消息｜文章專欄",
          tabLabel: "文章專欄",
          categoryKey: "articles",
        },
      },
    ],
  },
  {
    path: "/news/:slug",
    name: "NewsDetail",
    component: () => import("@/views/NewsDetailView.vue"),
    meta: { title: "最新消息" },
  },

  {
    path: "/contact",
    name: "Contact",
    component: () => import("@/views/ContactView.vue"),
    meta: { title: "聯絡我們" },
  },
  {
    path: "/terms",
    name: "Terms",
    component: () => import("@/views/TermsView.vue"),
    meta: { title: "服務條款" },
  },

  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("@/views/NotFoundView.vue"),
    meta: { title: "找不到頁面" },
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: "smooth",
      };
    }
    return { top: 0 };
  },
});

router.afterEach((to) => {
  const baseTitle = "雲築智聯";
  document.title = to?.meta?.title ? `${to.meta.title}｜${baseTitle}` : baseTitle;
});

export default router;
