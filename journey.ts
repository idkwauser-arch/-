export type ShapeName =
  | "voidTiny"
  | "awarenessSphere"
  | "fragments"
  | "cosmicExplosion"
  | "earthSphere"
  | "lifeHelix"
  | "humanSilhouette"
  | "dissolveScatter"
  | "cosmicWeb"
  | "unityMandala";

export interface Chapter {
  id: string;
  navLabel: string;
  index: number;
  shape: ShapeName;
  colorA: string;
  colorB: string;
  eyebrow: string;
  title: string;
  lines: string[];
  align: "center" | "start" | "end";
}

// خلأ → نور → کیهان → حیات → خودآگاهی → بازگشت → وحدت
export const JOURNEY_STAGES = [
  "خلأ",
  "نور",
  "کیهان",
  "حیات",
  "خودآگاهی",
  "بازگشت",
  "وحدت",
];

export const chapters: Chapter[] = [
  {
    id: "pre-beginning",
    navLabel: "آغاز",
    index: 0,
    shape: "voidTiny",
    colorA: "#04030a",
    colorB: "#150f28",
    eyebrow: "فصل اول",
    title: "پیش از آغاز",
    lines: [
      "پیش از هر شکل، پیش از هر نام، پیش از زمان و مکان، تنها امکانِ آگاهی وجود داشت.",
      "نه جسم بود، نه اندازه، نه جهت؛ فقط حضوری خاموش و بی‌مرز.",
    ],
    align: "center",
  },
  {
    id: "absolute-awareness",
    navLabel: "آگاهی مطلق",
    index: 1,
    shape: "awarenessSphere",
    colorA: "#3d3b8e",
    colorB: "#fff3d6",
    eyebrow: "فصل دوم",
    title: "آگاهی مطلق",
    lines: [
      "برای فهمیدن، آن را به شکل دایره‌ای بزرگ تصور می‌کنیم؛ نه چون واقعاً دایره است، بلکه چون ذهن ما به تصویر نیاز دارد.",
      "این آگاهی، اصلِ بنیادینِ وجود است؛ ناظر، تجربه‌گر و امکانِ شناخت.",
    ],
    align: "center",
  },
  {
    id: "division",
    navLabel: "تقسیم",
    index: 2,
    shape: "fragments",
    colorA: "#5b3ea6",
    colorB: "#f4e3b2",
    eyebrow: "فصل سوم",
    title: "تقسیم شدن برای تجربه",
    lines: [
      "آگاهیِ واحد برای شناختن خود، به نقطه‌دیدهای بی‌شمار تبدیل می‌شود.",
      "هر جرقه، امکان یک زندگی است؛ یک نگاه تازه به هستی.",
    ],
    align: "start",
  },
  {
    id: "cosmic-birth",
    navLabel: "تولد کیهان",
    index: 3,
    shape: "cosmicExplosion",
    colorA: "#2c1a52",
    colorB: "#3fa8ff",
    eyebrow: "فصل چهارم",
    title: "تولد کیهان",
    lines: [
      "در زبان نمادین این نظریه، پیدایش کیهان می‌تواند صحنه‌ای باشد که آگاهی، امکان تجربه را به فضا، زمان، ماده و انرژی می‌سپارد.",
      "این تصویر، توضیح علمی بیگ‌بنگ نیست؛ بلکه برداشتی فلسفی از پرسشِ پیش از آغاز است.",
    ],
    align: "end",
  },
  {
    id: "earth",
    navLabel: "زمین و زندگی",
    index: 4,
    shape: "earthSphere",
    colorA: "#0f3d63",
    colorB: "#3fd6ac",
    eyebrow: "فصل پنجم",
    title: "زمین",
    lines: [
      "در گوشه‌ای از کیهان، ماده به پیچیدگی رسید؛ ستاره‌ها عنصر ساختند، سیاره‌ها شکل گرفتند، و زمین به خانه‌ای برای تجربه تبدیل شد.",
    ],
    align: "center",
  },
  {
    id: "life",
    navLabel: "حیات",
    index: 5,
    shape: "lifeHelix",
    colorA: "#1c5b4a",
    colorB: "#3fd6ac",
    eyebrow: "فصل ششم",
    title: "حیات",
    lines: [
      "حیات، آزمایشگاه آگاهی شد.",
      "هر موجود، راهی متفاوت برای لمس جهان بود: دیدن، شنیدن، ترسیدن، خواستن، زیستن.",
    ],
    align: "start",
  },
  {
    id: "human",
    navLabel: "انسان",
    index: 6,
    shape: "humanSilhouette",
    colorA: "#3a2350",
    colorB: "#e8a35c",
    eyebrow: "فصل هفتم",
    title: "انسان",
    lines: [
      "وقتی انسان متولد می‌شود، جرقه‌ای از آگاهی وارد تجربه‌ای فردی می‌شود.",
      "از آن لحظه، جهان از یک زاویه تازه دیده می‌شود: از پشت چشم‌های یک من.",
      "هر رنج، هر شادی، هر انتخاب و هر فهم، لایه‌ای به عمق آگاهی اضافه می‌کند.",
    ],
    align: "center",
  },
  {
    id: "growth",
    navLabel: "رشد آگاهی",
    index: 7,
    shape: "humanSilhouette",
    colorA: "#4a2d63",
    colorB: "#fff3d6",
    eyebrow: "فصل هشتم",
    title: "رشد آگاهی",
    lines: ["هر تجربه، لایه‌ای تازه به هستهٔ درونی می‌افزاید. آن‌ها را لمس کن."],
    align: "center",
  },
  {
    id: "death",
    navLabel: "مرگ و بازگشت",
    index: 8,
    shape: "dissolveScatter",
    colorA: "#1a1730",
    colorB: "#c9b8ff",
    eyebrow: "فصل نهم",
    title: "مرگ، نه پایان",
    lines: [
      "در این مدل، مرگ پایان آگاهی نیست؛ پایان ابزار فیزیکی تجربه است.",
      "بدن خاموش می‌شود، اما کیفیتِ تجربه‌شدهٔ آگاهی به منبع بازمی‌گردد.",
    ],
    align: "center",
  },
  {
    id: "return",
    navLabel: "بازگشت",
    index: 9,
    shape: "awarenessSphere",
    colorA: "#3d3b8e",
    colorB: "#fff3d6",
    eyebrow: "فصل دهم",
    title: "بازگشت",
    lines: [
      "آگاهی بازمی‌گردد، اما همان جرقه آغازین نیست.",
      "او با خاطره، فهم، درد، عشق، شکست، انتخاب و شناخت بازمی‌گردد.",
      "کل، از طریق جزء، خود را بیشتر شناخته است.",
    ],
    align: "center",
  },
  {
    id: "cosmos-others",
    navLabel: "آگاهی کل",
    index: 10,
    shape: "cosmicWeb",
    colorA: "#12213f",
    colorB: "#3fa8ff",
    eyebrow: "فصل یازدهم",
    title: "آگاهی در سراسر کیهان",
    lines: [
      "اگر در جایی دیگر از کیهان، تجربه و آگاهی شکل بگیرد، آنجا نیز می‌تواند یکی از پنجره‌های هستی به سوی خودش باشد.",
      "زمین تنها صحنه نیست؛ شاید یکی از بی‌شمار نقطه‌دیدها باشد.",
    ],
    align: "start",
  },
  {
    id: "unity",
    navLabel: "آگاهی کل",
    index: 11,
    shape: "unityMandala",
    colorA: "#2c1a52",
    colorB: "#fff3d6",
    eyebrow: "فصل دوازدهم",
    title: "وحدت",
    lines: [
      "هستی، آگاهیِ واحدی است که خود را به بی‌شمار موجود تقسیم کرده تا از طریق تجربهٔ آن‌ها خودش را بشناسد، رشد کند و به درک عمیق‌تری از وجود برسد.",
      "ما جدا نیستیم؛ ما زاویه‌های متفاوتِ یک آگاهیِ بزرگ‌تر هستیم.",
    ],
    align: "center",
  },
];

export interface ExperienceCard {
  id: string;
  label: string;
  text: string;
}

export const experienceCards: ExperienceCard[] = [
  { id: "world", label: "شناخت جهان", text: "آگاهی با دیدن جهان، مرزهای خود را گسترش می‌دهد." },
  { id: "feeling", label: "احساسات", text: "احساس، زبان خام تجربه است." },
  { id: "pain-joy", label: "رنج و شادی", text: "درد و لذت، عمق را به بودن اضافه می‌کنند." },
  { id: "choice", label: "انتخاب‌ها", text: "در انتخاب، آگاهی خود را شکل می‌دهد." },
  { id: "knowledge", label: "دانش", text: "دانش، نقشه‌ای روشن‌تر از تاریکی می‌سازد." },
  { id: "self-knowledge", label: "خودشناسی", text: "آگاهی وقتی به خود نگاه می‌کند، مرحله‌ای تازه آغاز می‌شود." },
  { id: "understanding-others", label: "درک دیگران", text: "با فهم دیگری، آگاهی از زندانِ من عبور می‌کند." },
];

export interface RelatedIdea {
  title: string;
  englishTitle?: string;
}

export const relatedIdeas: RelatedIdea[] = [
  { title: "پان‌سایکیسم", englishTitle: "Panpsychism" },
  { title: "ایده‌آلیسم فلسفی" },
  { title: "عرفان وحدت وجود" },
  { title: "نظریه‌های غیرمادی آگاهی" },
  { title: "کیهان به مثابه فرایند خودشناسی" },
];

export const theoryPoints: string[] = [
  "آگاهی، اصل بنیادین فرض می‌شود.",
  "موجودات زنده، حاملان موقت آگاهی فردی هستند.",
  "تجربه، باعث پیچیده‌تر شدن آگاهی می‌شود.",
  "مرگ، بازگشت آگاهی فردی به منبع کل است.",
  "خدا، در این نگاه، می‌تواند همان آگاهی کل باشد؛ بزرگ‌ترین دانایی و گسترده‌ترین حضور.",
  "این مدل، اثبات علمی ندارد و بیشتر یک چارچوب فلسفی، عرفانی و هستی‌شناختی است.",
];
