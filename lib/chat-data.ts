export type ChatMessage = {
  id: string;
  sender: "doctor" | "patient";
  text: string;
  time: string;
  read?: boolean;
  attachment?: { name: string; detail: string };
};

export type Conversation = {
  id: string;
  name: string;
  patientId: string;
  avatarTone: "blue" | "peach" | "mint" | "violet" | "rose";
  condition: string;
  phone: string;
  appointment: string;
  lastMessage: string;
  time: string;
  unreadCount: number;
  online: boolean;
  messages: ChatMessage[];
};

export const conversations: Conversation[] = [
  {
    id: "sara-mohammadi",
    name: "سارا محمدی",
    patientId: "MG-2048",
    avatarTone: "peach",
    condition: "پیگیری فشار خون",
    phone: "۰۹۱۲ ۳۴۵ ۶۷۸۹",
    appointment: "امروز، ساعت ۹:۰۰",
    lastMessage: "نتیجه آزمایش را هم برایتان فرستادم.",
    time: "۱۰:۲۴",
    unreadCount: 2,
    online: true,
    messages: [
      { id: "sara-1", sender: "patient", text: "سلام دکتر، وقتتون بخیر. فشار خونم امروز کمی بالاتر از معمول بود.", time: "۱۰:۰۶" },
      { id: "sara-2", sender: "doctor", text: "سلام خانم محمدی، لطفاً بعد از پنج دقیقه استراحت دوباره اندازه‌گیری کنید و عدد را بفرستید.", time: "۱۰:۱۰", read: true },
      { id: "sara-3", sender: "patient", text: "الان ۱۳ روی ۸ بود. دارو را طبق دستور مصرف کردم.", time: "۱۰:۱۸" },
      { id: "sara-4", sender: "patient", text: "نتیجه آزمایش را هم برایتان فرستادم.", time: "۱۰:۲۴", attachment: { name: "نتیجه آزمایش خون.pdf", detail: "PDF · ۲٫۴ مگابایت" } },
    ],
  },
  {
    id: "arman-karimi",
    name: "آرمان کریمی",
    patientId: "MG-2047",
    avatarTone: "mint",
    condition: "بررسی نتیجه آزمایش",
    phone: "۰۹۱۰ ۱۲۳ ۴۵۶۷",
    appointment: "فردا، ساعت ۹:۳۰",
    lastMessage: "برای نوبت فردا ساعت ۹ امکانش هست؟",
    time: "دیروز",
    unreadCount: 1,
    online: false,
    messages: [
      { id: "arman-1", sender: "doctor", text: "سلام آقای کریمی، نتیجه آزمایش خون شما رسید. برای بررسی دقیق‌تر یک نوبت پیگیری در نظر بگیریم.", time: "۱۶:۴۰", read: true },
      { id: "arman-2", sender: "patient", text: "برای نوبت فردا ساعت ۹ امکانش هست؟", time: "۱۷:۰۵" },
    ],
  },
  {
    id: "maryam-ahmadi",
    name: "مریم احمدی",
    patientId: "MG-2046",
    avatarTone: "violet",
    condition: "پیگیری درمان",
    phone: "۰۹۳۵ ۷۶۵ ۴۳۲۱",
    appointment: "۲۸ آبان، ساعت ۱۰:۱۵",
    lastMessage: "داروها را طبق دستور مصرف کردم.",
    time: "دیروز",
    unreadCount: 0,
    online: false,
    messages: [
      { id: "maryam-1", sender: "patient", text: "سلام دکتر، داروها را طبق دستور مصرف کردم و حالم بهتر است.", time: "۱۴:۱۲" },
      { id: "maryam-2", sender: "doctor", text: "خوشحالم که بهتر هستید. لطفاً مصرف دارو را تا زمان ویزیت بعدی ادامه دهید.", time: "۱۴:۲۵", read: true },
    ],
  },
  {
    id: "ali-rezaei",
    name: "علی رضایی",
    patientId: "MG-2045",
    avatarTone: "blue",
    condition: "مراقبت قلبی",
    phone: "۰۹۱۹ ۸۷۶ ۵۴۳۲",
    appointment: "۲۹ آبان، ساعت ۱۱:۰۰",
    lastMessage: "سپاس از پیگیری شما، حالم بهتر است.",
    time: "۲۱ آبان",
    unreadCount: 0,
    online: false,
    messages: [
      { id: "ali-1", sender: "doctor", text: "سلام آقای رضایی، برای پیگیری وضعیت‌تان پیام می‌دهم. این هفته علائم جدیدی داشتید؟", time: "۱۱:۱۰", read: true },
      { id: "ali-2", sender: "patient", text: "سپاس از پیگیری شما، حالم بهتر است و فشار خونم هم پایدار بوده.", time: "۱۱:۳۲" },
    ],
  },
];

export function getConversation(id: string) {
  return conversations.find((conversation) => conversation.id === id);
}
