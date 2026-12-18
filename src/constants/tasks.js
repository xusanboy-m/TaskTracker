export const STORAGE_KEYS = {
  TASKS: "vazifalar_tracker_tasks_v1",
  INITIALIZED: "vazifalar_tracker_initialized_v1",
  THEME: "vazifalar_tracker_theme_v1",
  VIEW: "vazifalar_tracker_view_v1",
};

export const STATUS_OPTIONS = [
  { value: "todo", label: "Kutilmoqda" },
  { value: "in_progress", label: "Bajarilmoqda" },
  { value: "done", label: "Bajarildi" },
];

export const STATUS_LABELS = {
  todo: "Kutilmoqda",
  in_progress: "Bajarilmoqda",
  done: "Bajarildi",
};

export const STATUS_CYCLE = {
  todo: "in_progress",
  in_progress: "done",
  done: "todo",
};

export const PRIORITY_OPTIONS = [
  { value: "low", label: "Past" },
  { value: "medium", label: "O'rta" },
  { value: "high", label: "Yuqori" },
];

export const PRIORITY_LABELS = {
  low: "Past",
  medium: "O'rta",
  high: "Yuqori",
};

export const CATEGORY_OPTIONS = [
  { value: "work", label: "Ish" },
  { value: "study", label: "O'qish" },
  { value: "personal", label: "Shaxsiy" },
];

export const CATEGORY_LABELS = {
  work: "Ish",
  study: "O'qish",
  personal: "Shaxsiy",
};

export function generateTaskId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function toISODateOffset(daysOffset = 0) {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function createSampleTasks() {
  const now = Date.now();
  return [
    {
      id: generateTaskId(),
      title: "Loyiha taqdimoti uchun slaydlar tayyorlash",
      description:
        "Yangi chorak rejalari, asosiy KPI ko'rsatkichlari va dizayn maketlarini birlashtirish.",
      priority: "high",
      category: "work",
      dueDate: toISODateOffset(0),
      status: "in_progress",
      createdAt: now - 500000,
    },
    {
      id: generateTaskId(),
      title: "TypeScript va React optimizatsiya mavzusini o'rganish",
      description:
        "Memoization, custom hooklar va komponent arxitekturasi bo'yicha amaliy mashqlar bajarish.",
      priority: "medium",
      category: "study",
      dueDate: toISODateOffset(2),
      status: "todo",
      createdAt: now - 400000,
    },
    {
      id: generateTaskId(),
      title: "Mijozlar bilan haftalik uchrashuv o'tkazish",
      description:
        "Dizayn bo'yicha fikr-mulohazalarni yig'ish va keyingi sprint vazifalarini tasdiqlash.",
      priority: "high",
      category: "work",
      dueDate: toISODateOffset(-1),
      status: "done",
      createdAt: now - 300000,
    },
    {
      id: generateTaskId(),
      title: "Ertalabki yugurish va sport zaliga borish",
      description:
        "Kamida 45 daqiqa kardio mashqlari va cho'zilish mashqlarini bajarish.",
      priority: "low",
      category: "personal",
      dueDate: toISODateOffset(1),
      status: "todo",
      createdAt: now - 200000,
    },
    {
      id: generateTaskId(),
      title: "Ingliz tili bo'yicha insho yozish",
      description:
        "IELTS Writing Task 2 uchun 2 ta mavzuda namuna insho yozib tekshirish.",
      priority: "medium",
      category: "study",
      dueDate: toISODateOffset(3),
      status: "in_progress",
      createdAt: now - 100000,
    },
    {
      id: generateTaskId(),
      title: "Oylik shaxsiy byudjetni rejalashtirish",
      description:
        "Kirim-chiqimlarni jadvalga kiritish va jamg'arma qismini ajratish.",
      priority: "low",
      category: "personal",
      dueDate: toISODateOffset(5),
      status: "done",
      createdAt: now - 50000,
    },
  ];
}
