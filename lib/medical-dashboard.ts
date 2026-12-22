import type { IconName } from "@/components/ui/icon";

export type MedicalStatus = "new" | "progress" | "ready" | "cancelled";

export type MedicalCardData = {
  name: string;
  identifier: string;
  status: MedicalStatus;
  statusLabel: string;
  statusTone: "blue" | "amber" | "green" | "rose" | "neutral";
  avatarTone: "blue" | "peach" | "mint" | "violet" | "rose";
  meta: { label: string; value: string }[];
  items: { icon: IconName; title: string; detail: string; value?: string; tone: string }[];
  noteLabel: string;
  note: string;
  action: string;
  href: string;
};

export type MedicalBoardView = {
  route: string;
  title: string;
  subtitle: string;
  actionLabel: string;
  stats: { label: string; value: string; icon: IconName; tone: string }[];
  filters: { value: MedicalStatus; label: string }[];
  cards: MedicalCardData[];
};

const appointmentCards: MedicalCardData[] = [
  {
    name: "سارا محمدی",
    identifier: "پرونده #۲۰۴۸",
    status: "new",
    statusLabel: "نوبت جدید",
    statusTone: "blue",
    avatarTone: "peach",
    meta: [{ label: "زمان مراجعه", value: "۰۹:۰۰" }, { label: "نوع ویزیت", value: "دوره‌ای" }],
    items: [
      { icon: "heart", title: "فشار خون", detail: "پیگیری وضعیت", value: "۱۳ روی ۸", tone: "peach" },
      { icon: "file", title: "نسخه دارویی", detail: "لوزارتان · روزانه", value: "۲ قلم", tone: "blue" },
    ],
    noteLabel: "یادداشت پزشک",
    note: "نتیجه آزمایش اخیر همراه بیمار است.",
    action: "مشاهده پرونده",
    href: "/patients",
  },
  {
    name: "آرمان کریمی",
    identifier: "پرونده #۲۰۴۷",
    status: "progress",
    statusLabel: "در حال ویزیت",
    statusTone: "amber",
    avatarTone: "mint",
    meta: [{ label: "زمان مراجعه", value: "۰۹:۳۰" }, { label: "نوع ویزیت", value: "مشاوره" }],
    items: [
      { icon: "activity", title: "نوار قلب", detail: "بررسی ریتم", value: "امروز", tone: "mint" },
      { icon: "file", title: "آزمایش خون", detail: "نتیجه آماده بررسی", value: "PDF", tone: "blue" },
    ],
    noteLabel: "شرح مراجعه",
    note: "بررسی تپش قلب و نتیجه آزمایش.",
    action: "جزئیات نوبت",
    href: "/appointments",
  },
  {
    name: "مریم احمدی",
    identifier: "پرونده #۲۰۴۶",
    status: "ready",
    statusLabel: "آماده پیگیری",
    statusTone: "green",
    avatarTone: "violet",
    meta: [{ label: "زمان مراجعه", value: "۱۰:۱۵" }, { label: "نوع ویزیت", value: "پیگیری" }],
    items: [
      { icon: "stethoscope", title: "ارزیابی قلب", detail: "ویزیت دوره‌ای", value: "۳ ماه", tone: "violet" },
      { icon: "file", title: "اکوکاردیوگرافی", detail: "آخرین نتیجه", value: "PDF", tone: "blue" },
    ],
    noteLabel: "یادداشت پزشک",
    note: "روند درمان مناسب است؛ پیگیری دوره‌ای انجام شود.",
    action: "مشاهده پرونده",
    href: "/records",
  },
  {
    name: "علی رضایی",
    identifier: "پرونده #۲۰۴۵",
    status: "progress",
    statusLabel: "در حال ویزیت",
    statusTone: "amber",
    avatarTone: "blue",
    meta: [{ label: "زمان مراجعه", value: "۱۱:۰۰" }, { label: "نوع ویزیت", value: "پیگیری" }],
    items: [
      { icon: "heart", title: "مراقبت قلبی", detail: "بررسی علائم", value: "پایدار", tone: "peach" },
      { icon: "file", title: "داروهای مصرفی", detail: "مطابق نسخه قبلی", value: "۳ قلم", tone: "blue" },
    ],
    noteLabel: "یادداشت پزشک",
    note: "فشار خون در محدوده طبیعی ثبت شده است.",
    action: "جزئیات نوبت",
    href: "/appointments",
  },
  {
    name: "نگار موسوی",
    identifier: "پرونده #۲۰۴۴",
    status: "cancelled",
    statusLabel: "لغو شده",
    statusTone: "rose",
    avatarTone: "rose",
    meta: [{ label: "زمان مراجعه", value: "۱۱:۳۰" }, { label: "نوع ویزیت", value: "ویزیت جدید" }],
    items: [
      { icon: "activity", title: "شرح حال", detail: "چکاپ عمومی", value: "ثبت شد", tone: "mint" },
      { icon: "file", title: "پرونده پزشکی", detail: "سوابق اولیه", value: "۲ مورد", tone: "blue" },
    ],
    noteLabel: "وضعیت نوبت",
    note: "بیمار درخواست تغییر زمان مراجعه داده است.",
    action: "مشاهده پرونده",
    href: "/patients",
  },
  {
    name: "کیان نادری",
    identifier: "پرونده #۲۰۴۳",
    status: "ready",
    statusLabel: "آماده پیگیری",
    statusTone: "green",
    avatarTone: "peach",
    meta: [{ label: "زمان مراجعه", value: "۱۲:۰۰" }, { label: "نوع ویزیت", value: "کنترل" }],
    items: [
      { icon: "heart", title: "کلسترول", detail: "پیگیری درمان", value: "طبیعی", tone: "peach" },
      { icon: "file", title: "آزمایش خون", detail: "آخرین نتیجه", value: "PDF", tone: "blue" },
    ],
    noteLabel: "یادداشت پزشک",
    note: "پاسخ آزمایش‌ها برای بررسی آماده است.",
    action: "مشاهده پرونده",
    href: "/records",
  },
];

const statuses: MedicalBoardView["filters"] = [
  { value: "new", label: "جدید" },
  { value: "progress", label: "در حال بررسی" },
  { value: "ready", label: "آماده پیگیری" },
  { value: "cancelled", label: "لغو شده" },
];

export const medicalBoards: Record<string, MedicalBoardView> = {
  dashboard: {
    route: "/",
    title: "داشبورد",
    subtitle: "نمای کلی نوبت‌ها و وضعیت بیماران",
    actionLabel: "ثبت نوبت",
    stats: [
      { label: "نوبت‌های جدید", value: "۱۸", icon: "calendar", tone: "violet" },
      { label: "در حال ویزیت", value: "۲", icon: "activity", tone: "amber" },
      { label: "آماده پیگیری", value: "۷", icon: "check", tone: "mint" },
      { label: "لغو شده", value: "۳", icon: "close", tone: "rose" },
    ],
    filters: statuses,
    cards: appointmentCards,
  },
  patients: {
    route: "/patients",
    title: "بیماران",
    subtitle: "فهرست بیماران و آخرین وضعیت پرونده‌ها",
    actionLabel: "افزودن بیمار",
    stats: [
      { label: "کل بیماران", value: "۱,۲۴۸", icon: "users", tone: "violet" },
      { label: "پرونده‌های فعال", value: "۹۶۴", icon: "heart", tone: "amber" },
      { label: "نیازمند پیگیری", value: "۲۸", icon: "clock", tone: "mint" },
      { label: "بیماران جدید", value: "۱۲", icon: "plus", tone: "rose" },
    ],
    filters: statuses,
    cards: appointmentCards.map((card, index) => ({
      ...card,
      status: index === 4 ? "cancelled" : index === 2 || index === 5 ? "ready" : index === 1 || index === 3 ? "progress" : "new",
      statusLabel: index === 4 ? "نیازمند تماس" : index === 2 || index === 5 ? "فعال" : "پرونده فعال",
      noteLabel: "آخرین مراجعه",
      note: ["امروز، ساعت ۹:۰۰", "امروز، ساعت ۸:۳۰", "دیروز، ساعت ۱۶:۱۵", "۲ روز پیش", "هفته گذشته", "هفته گذشته"][index],
      action: "مشاهده پرونده",
      href: "/patients",
    })),
  },
  appointments: {
    route: "/appointments",
    title: "نوبت‌ها",
    subtitle: "برنامه امروز مطب و وضعیت ویزیت‌ها",
    actionLabel: "ثبت نوبت جدید",
    stats: [
      { label: "نوبت‌های جدید", value: "۱۸", icon: "calendar", tone: "violet" },
      { label: "در حال ویزیت", value: "۲", icon: "activity", tone: "amber" },
      { label: "آماده پیگیری", value: "۷", icon: "check", tone: "mint" },
      { label: "لغو شده", value: "۳", icon: "close", tone: "rose" },
    ],
    filters: statuses,
    cards: appointmentCards,
  },
  records: {
    route: "/records",
    title: "پرونده پزشکی",
    subtitle: "مدارک، نسخه‌ها و نتایج آزمایش بیماران",
    actionLabel: "افزودن پرونده",
    stats: [
      { label: "پرونده‌های امروز", value: "۱۸", icon: "file", tone: "violet" },
      { label: "در حال بررسی", value: "۲", icon: "activity", tone: "amber" },
      { label: "نتایج آماده", value: "۷", icon: "check", tone: "mint" },
      { label: "نیازمند تکمیل", value: "۳", icon: "clock", tone: "rose" },
    ],
    filters: statuses,
    cards: appointmentCards.map((card, index) => ({
      ...card,
      status: index === 0 || index === 3 ? "new" : index === 1 || index === 4 ? "progress" : "ready",
      statusTone: index === 0 || index === 3 ? "blue" : index === 1 || index === 4 ? "amber" : "green",
      statusLabel: index === 0 || index === 3 ? "مدرک جدید" : index === 1 || index === 4 ? "در حال بررسی" : "تکمیل شده",
      meta: [{ label: "تاریخ ثبت", value: index === 0 ? "امروز" : "این هفته" }, { label: "نوع پرونده", value: index % 2 === 0 ? "آزمایش" : "تصویربرداری" }],
      items: [
        { icon: "file", title: index % 2 === 0 ? "نتیجه آزمایش خون" : "اکوکاردیوگرافی", detail: "پیوست پرونده بیمار", value: "PDF", tone: "blue" },
        { icon: "heart", title: "خلاصه بالینی", detail: card.items[0].detail, value: "مشاهده", tone: "peach" },
      ],
      noteLabel: "یادداشت پرونده",
      note: "مدرک به پرونده پزشکی بیمار پیوست شده است.",
      action: "مشاهده پرونده",
      href: "/records",
    })),
  },
  messages: {
    route: "/messages",
    title: "پیام‌ها",
    subtitle: "گفتگوهای اخیر با بیماران",
    actionLabel: "پیام جدید",
    stats: [
      { label: "پیام‌های جدید", value: "۱۸", icon: "mail", tone: "violet" },
      { label: "پاسخ‌های در انتظار", value: "۲", icon: "clock", tone: "amber" },
      { label: "گفتگوهای امروز", value: "۷", icon: "users", tone: "mint" },
      { label: "بسته شده", value: "۳", icon: "check", tone: "rose" },
    ],
    filters: statuses,
    cards: appointmentCards.map((card, index) => ({
      ...card,
      status: index === 0 || index === 1 ? "new" : index === 2 || index === 5 ? "ready" : "progress",
      statusTone: index < 2 ? "blue" : index === 2 || index === 5 ? "green" : "amber",
      statusLabel: index === 0 || index === 1 ? "پیام جدید" : index === 2 || index === 5 ? "پاسخ داده شد" : "در انتظار پاسخ",
      meta: [{ label: "آخرین پیام", value: index === 0 ? "۱۰:۲۴" : "دیروز" }, { label: "موضوع گفتگو", value: "پیگیری درمان" }],
      items: [{ icon: "mail", title: "پیام بیمار", detail: "سلام دکتر، نتیجه آزمایش را ارسال کردم.", value: "جدید", tone: "violet" }],
      noteLabel: "پاسخ قبلی شما",
      note: "ممنون، نتیجه را بررسی می‌کنم و اطلاع می‌دهم.",
      action: "باز کردن گفتگو",
      href: "/messages",
    })),
  },
  settings: {
    route: "/settings",
    title: "تنظیمات مطب",
    subtitle: "مدیریت اطلاعات مطب و ترجیحات حساب",
    actionLabel: "ویرایش پروفایل",
    stats: [
      { label: "پروفایل پزشک", value: "کامل", icon: "stethoscope", tone: "violet" },
      { label: "ساعات کاری", value: "۸–۱۶", icon: "clock", tone: "amber" },
      { label: "اعلان‌ها", value: "فعال", icon: "bell", tone: "mint" },
      { label: "امنیت حساب", value: "ایمن", icon: "shield", tone: "rose" },
    ],
    filters: statuses,
    cards: [
      {
        ...appointmentCards[0],
        name: "دکتر نیما رضایی",
        identifier: "متخصص قلب و عروق",
        status: "ready",
        statusLabel: "پروفایل تأیید شده",
        statusTone: "green",
        meta: [{ label: "شماره نظام پزشکی", value: "۱۲۳۴۵۶" }, { label: "مطب", value: "تهران، خیابان ولیعصر" }],
        items: [
          { icon: "mail", title: "ایمیل", detail: "nima.rezaei@example.ir", value: "تأیید", tone: "blue" },
          { icon: "clock", title: "ساعات کاری", detail: "شنبه تا چهارشنبه", value: "۸ تا ۱۶", tone: "mint" },
        ],
        noteLabel: "وضعیت حساب",
        note: "اطلاعات حساب و مجوز حرفه‌ای شما به‌روز است.",
        action: "ویرایش پروفایل",
        href: "/settings",
      },
      ...appointmentCards.slice(1, 4).map((card, index) => ({
        ...card,
        name: ["اعلان‌های مطب", "امنیت و حریم خصوصی", "پشتیبان‌گیری"][index],
        identifier: ["تنظیمات اطلاع‌رسانی", "محافظت از پرونده‌ها", "ذخیره‌سازی امن"][index],
        avatarTone: (["violet", "mint", "blue"] as const)[index],
        status: "ready" as const,
        statusLabel: ["اعلان‌ها فعال", "حریم خصوصی", "پشتیبان‌گیری"][index],
        statusTone: "green" as const,
        meta: [{ label: "دسته‌بندی", value: ["اطلاع‌رسانی", "امنیت حساب", "ذخیره‌سازی"][index] }, { label: "وضعیت", value: "فعال" }],
        items: [
          { icon: (["bell", "shield", "file"] as const)[index], title: ["یادآوری نوبت", "تأیید دومرحله‌ای", "نسخه پشتیبان"][index], detail: ["اعلان برای نوبت‌های جدید", "محافظت از اطلاعات بیمار", "ذخیره امن پرونده‌ها"][index], value: "فعال", tone: "mint" },
        ],
        noteLabel: "توضیحات",
        note: ["پیش از هر نوبت یادآوری دریافت می‌کنید.", "حساب شما با تأیید دومرحله‌ای محافظت می‌شود.", "اطلاعات پرونده‌ها به‌صورت امن نگهداری می‌شوند."][index],
        action: "مدیریت تنظیمات",
        href: "/settings",
      })),
    ],
  },
};
