/**
 * All site copy lives here, taken from the client's Muse landing page.
 * Edit wording and prices in this file; components only handle layout.
 */
import {
  Apple, Award, Backpack, Bath, BookOpen, Coffee, Coins, Flower2, Globe, Heart,
  HeartHandshake, House, Laptop, Medal, Moon, PersonStanding, Rainbow, Star,
  Sunrise, Users, Utensils, WalletCards, Zap, type LucideIcon,
} from "lucide-react";

export const INSTAGRAM = {
  handle: "@rainbowholysticfoundation",
  url: "https://www.instagram.com/rainbowholysticfoundation",
};

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

/* ---------- products ---------- */

export type ProductId = "quest" | "sisters" | "bundle";

export const products: Record<
  ProductId,
  { name: string; price: number; headline: string; sub: string; pickName: string; pickSub: string; included: string[] }
> = {
  quest: {
    name: "The Rainbow Lotus Quest",
    price: 2999,
    headline: "The Rainbow Lotus Quest",
    sub: "An 11-day Divine Children Life Vision Journey for ages 3+ — 12 life skills through play, badges and joyful Team Quests.",
    pickName: "The Rainbow Lotus Quest",
    pickSub: "For Divine Children · ages 3+ · Special price (full value ₹4,999)",
    included: [
      "Video lessons on all 12 life-skill petals",
      "Rainbow Lotus activity journal / workbook (Little Explorers 5–7 · Big Explorers 8–12 · parent-led 3–4)",
      "11 days of quest cards with badges & Light Points",
      "Lotus Star Chart to watch each petal bloom",
      "Real examples from Rajalaxmi’s home",
      "Day 1 & Day 11 petal scores to see the change",
      "Champion Certificate on completion",
      "Free Divine Community to share your wins",
    ],
  },
  sisters: {
    name: "Divine Sisters Life Vision Journey",
    price: 2999,
    headline: "Divine Sisters Life Vision",
    sub: "Your own 11 days across the twelve petals — from celebrating you to financial abundance and spiritual wellbeing.",
    pickName: "Divine Sisters Life Vision",
    pickSub: "For women · your own 11 days · Special price (full value ₹4,999)",
    included: [
      "Recorded video lessons for all 11 days",
      "Journey workbook & day cards for every petal",
      "Divine routines — morning & evening rituals that hold",
      "Joyous organised home & harmony in relationships",
      "Technology for good & financial abundance",
      "Your one-page Divine Life Vision",
      "Signed Divine Promise — Dharma · Karma Yoga · Prasada Buddhi",
      "Free Divine Community to share your wins",
    ],
  },
  bundle: {
    name: "The Family Bundle (both journeys)",
    price: 4999,
    headline: "Both journeys, blooming together",
    sub: "Your child’s Rainbow Lotus Quest + your Divine Sisters Life Vision — 11 self-paced days each, petal by petal.",
    pickName: "The Family Bundle",
    pickSub: "Bundle price for both journeys",
    included: [
      "Everything in The Rainbow Lotus Quest for your child",
      "Everything in Divine Sisters Life Vision for you",
      "One shared family language of calm, gratitude & joy",
      "Workbook, quest cards, badges & Champion Certificate",
      "Your one-page Divine Life Vision & signed Divine Promise",
      "Day 1 & Day 11 petal scores for both journeys",
      "Real examples from Rajalaxmi’s home",
      "Free Divine Community for the whole family’s wins",
    ],
  },
};

export const ebook = { name: "Ayurveda Ebook & Activity Book", price: 299, regular: 333 };
export const plateCourse = {
  name: "The Rainbow Plate Course",
  price: 1999,
  regular: 3999,
  included: [
    "9 conscious-eating habits with 9 badges",
    "Video lessons your child can practise at the next meal",
    "Rainbow nutrition guides for the whole family",
    "My Happy Plate! workbook",
  ],
};

export const plans: {
  id: ProductId; audience: string; title: string; text: string; was: string;
  terms: string; perDay: string; cta: string; included: string[];
}[] = [
  {
    id: "quest",
    audience: "For Divine Children · Ages 3+",
    title: "The Rainbow Lotus Quest",
    text: "An 11-day Divine Children Life Vision Journey — 12 life skills through play, badges and joyful Team Quests.",
    was: "Full value: ₹4,999",
    terms: "Special price: ₹2,999 · one-time · self-paced",
    perDay: "Less than ₹273 a day for 11 days",
    cta: "Join the Quest — ₹2,999",
    included: products.quest.included,
  },
  {
    id: "bundle",
    audience: "For the whole family",
    title: "The Family Bundle",
    text: "Both 11-day journeys together — your child’s Rainbow Lotus Quest and your Divine Sisters Life Vision, petal by petal, side by side.",
    was: "₹5,998 separately",
    terms: "Bundle price: ₹4,999 for both journeys · one-time · self-paced",
    perDay: "About ₹455 a day — for both of you together",
    cta: "Bloom together — ₹4,999",
    included: products.bundle.included.filter((i) => !/petal scores|Real examples/.test(i)),
  },
  {
    id: "sisters",
    audience: "For Divine Sisters · Women",
    title: "Divine Sisters Life Vision",
    text: "An 11-day journey across the twelve petals — from celebrating you to financial abundance and spiritual wellbeing.",
    was: "Full value: ₹4,999",
    terms: "Special price: ₹2,999 · one-time · self-paced",
    perDay: "Less than ₹273 a day for 11 days",
    cta: "Begin my journey — ₹2,999",
    included: products.sisters.included,
  },
];

/* ---------- navigation ---------- */

export const nav = [
  { label: "Journeys", href: "/#journeys" },
  { label: "12 Petals", href: "/#petals" },
  { label: "Stories", href: "/#stories" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Checkout", href: "/checkout" },
];

/* ---------- hero ---------- */

export const heroQuotes = [
  { quote: "It was hard to make him sit for anything… now he wants to show his school achievement, growing aware of things around him.", by: "Mother of a 6-year-old · Rainbow Lotus Quest" },
  { quote: "It brought my peace back.", by: "Divine Sister · Life Vision Journey" },
  { quote: "Nowadays my son is eating without screen time… I thought that I can’t change that, but now it has happened.", by: "Mother of a 4-year-old · personal guidance" },
  { quote: "I feel stronger, more energised and much more in tune with my body.", by: "Divine Sister · Life Vision Journey" },
];

/* ---------- Rajalaxmi ---------- */

export const credentials = [
  "Holistic Parent Coach", "Women Holistic Health Coach", "Kids Yoga Teacher", "Meditation Teacher",
  "Baby Brain Coach", "Early Literacy Coach", "Prenatal Yoga Teacher", "Menopause Coach",
];

export const stats = [
  { value: "300+", label: "divine families empowered worldwide" },
  { value: "12", label: "petals of holistic wellbeing" },
  { value: "11", label: "gentle days per journey" },
];

/* ---------- video testimonials ----------
 * To publish a video, put the portrait (9:16) file in /public/videos and set `video`,
 * e.g. video: "/videos/divine-children.mp4". A player then replaces the picture.
 * Captions stay anonymous: role, child's age and programme only, no names.
 * The Day 11 family video needs the parent's permission. */
export const videoStories: {
  label: string; title: string; quote: string; by: string; image: "children" | "sisters" | "bridge"; video?: string;
}[] = [
  { label: "Divine Children", title: "Divine Children family testimonial", quote: heroQuotes[0].quote, by: "Mother of a 6-year-old · Rainbow Lotus Quest", image: "children" },
  { label: "Divine Sisters", title: "Divine Sisters testimonial", quote: "It brought my peace back.", by: "Divine Sister · Life Vision Journey", image: "sisters" },
  { label: "Day 11 family", title: "Day 11 family vision testimonial", quote: "We as a family created so much joy… this journey has been so valuable in helping both me and my kids reflect on our vision.", by: "Mother & children · Family Bundle, Day 11", image: "bridge" },
];

/** Rajalaxmi's short invitation. Set to a file in /public/videos when it is ready. */
export const invitationVideo: string | undefined = undefined;

/* ---------- before you wonder ---------- */

export const notRequired: [string, string][] = [
  ["Lots of time", " — about 10 happy minutes a day is enough"],
  ["A perfect parent", " — just a loving one, learning alongside"],
  ["A big budget", " — no expensive materials or special equipment"],
  ["Live classes at fixed times", " you must not miss"],
  ["Being “spiritual enough”", " to begin"],
  ["Your child sitting still", " for long lessons"],
];
export const easierWay = [
  "Self-paced recorded video lessons — watch when your home is quiet, pause anytime",
  "Playful daily quest cards, badges and Light Points children beg to continue",
  "A colourful workbook with Little Explorers (5–7) and Big Explorers (8–12) paths; parent-led for ages 3–4",
  "Real examples from Rajalaxmi’s own home, not theory",
  "Day 1 and Day 11 petal scores, so you can see the blooming",
  "A free Divine Community to share wins and feel held by other families",
];
export const forYouIf = [
  "You long for calmer mornings, kinder words and joyful routines at home",
  "You want life skills — food, feelings, screens, sleep, money, kindness — taught with love",
  "You can give about ten happy minutes a day, at your own pace",
  "You want to grow alongside your child, not just instruct them",
];
export const waitIf = [
  "You want a live class with fixed timings",
  "You expect personal WhatsApp support inside a self-paced journey",
  "You are looking for a quick fix without small daily steps",
];

/* ---------- how it works ---------- */

export const steps = [
  { title: "Watch together", text: "One short recorded video lesson for the day’s petal — pause anytime, watch when your home is quiet." },
  { title: "Play & write", text: "Open that day’s workbook page or quest card. Little ones draw and colour; older children and Divine Sisters write, plan and reflect." },
  { title: "Celebrate the win", text: "Earn badges and Light Points, colour the Lotus Star Chart, and share your win with the free Divine Community." },
];

export const days: { title: string; icon: LucideIcon }[] = [
  { title: "Celebrate you", icon: Heart },
  { title: "Spiritual wellbeing", icon: Flower2 },
  { title: "Physical wellbeing", icon: PersonStanding },
  { title: "Home", icon: House },
  { title: "Technology", icon: Laptop },
  { title: "Vital force", icon: Zap },
  { title: "Routines", icon: Sunrise },
  { title: "Joy of relationships", icon: HeartHandshake },
  { title: "Passions and skills", icon: BookOpen },
  { title: "Service and legacy", icon: Globe },
  { title: "Financial abundance", icon: Coins },
];

export const moments: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "At breakfast", text: "One gratitude, one rainbow colour on the plate.", icon: Sunrise },
  { title: "After school", text: "The day’s quest card instead of straight to a screen.", icon: Backpack },
  { title: "At the family meal", text: "Conscious eating, together, screens away.", icon: Utensils },
  { title: "Before bath time", text: "Feelings Weather — name the day’s weather in the heart.", icon: Bath },
  { title: "At bedtime", text: "A story, a prayer, one star on the Lotus Chart.", icon: Moon },
  { title: "Your quiet cup of tea", text: "Divine Sister, your own page, your own petal.", icon: Coffee },
];

export const ages = [
  { age: "Ages 3–4", title: "Parent-led little hearts", text: "Stories, songs, quest cards and stars with you beside them. Short, playful, full of cuddles." },
  { age: "Ages 5–7", title: "Little Explorers", text: "Draw, colour and stick in the Rainbow Lotus workbook — a grown-up can read the words aloud." },
  { age: "Ages 8–12", title: "Big Explorers", text: "Write, plan and take on the challenge, with extra bits for curious, capable minds." },
];

/* ---------- the twelve petals ---------- */

export const petalColors = [
  "#d92f45", "#d9620c", "#b07d00", "#5a942f", "#2a8a48", "#178577",
  "#1f7fb5", "#4a6fd4", "#6a4fc4", "#9b3fa0", "#c2185b", "#d8437a",
];

export type Petal = { name: string; text: string; bloom: string; icon: LucideIcon };

export const childPetals: Petal[] = [
  { name: "Physical Wellbeing", text: "A strong, joyful body that loves to move, stretch and play every day.", bloom: "Your child asks for movement and outdoor play on their own.", icon: PersonStanding },
  { name: "Healthy Nutrition", text: "Conscious eating with colours — the Rainbow Plate, discovering foods that help the body shine.", bloom: "Mealtimes become calmer, more colourful and screen-free.", icon: Apple },
  { name: "Emotional Wellbeing", text: "Naming feelings like weather — sunny, cloudy, stormy — and learning they always pass.", bloom: "Big feelings get words instead of only tears or shouting.", icon: Heart },
  { name: "Joyous Home Space", text: "Keeping their own little space neat, organised and full of pride.", bloom: "Bag, shoes and books find their home without reminders.", icon: House },
  { name: "Technology for Good", text: "Good use of technology — choosing screens wisely instead of being chosen by them.", bloom: "Your child begins to ask, “Can I watch this?”", icon: Laptop },
  { name: "Restorative Sleep", text: "Gentle evening rhythms that help the body and mind rest deeply.", bloom: "Bedtime becomes a peaceful ritual, not a battle.", icon: Moon },
  { name: "Divine Routines", text: "Morning and evening routines that make the whole day flow with joy.", bloom: "Mornings start with purpose instead of rushing.", icon: Sunrise },
  { name: "Harmony in Relationships", text: "Compassion, gratitude and loving words for family, friends and all beings.", bloom: "Gratitude becomes a daily habit, not a forced “thank you”.", icon: HeartHandshake },
  { name: "Joy of Learning", text: "Questions, wonder and a curious mind that loves to explore.", bloom: "Homework and reading meet curiosity instead of resistance.", icon: BookOpen },
  { name: "Financial Abundance", text: "First financial wisdom — saving, choosing and valuing what we have.", bloom: "Your child understands saving before spending.", icon: Coins },
  { name: "World Contribution", text: "Helping hands and service at home — small hands that love to contribute.", bloom: "Helping becomes pride, not a chore.", icon: Globe },
  { name: "Spiritual Awakening", text: "My inner light — prayer, stillness and connection to the Divine within.", bloom: "A calm inner light your child can return to, always.", icon: Flower2 },
];

export const sisterPetals: Petal[] = [
  { name: "Celebrate You", text: "Begin by honouring the woman you are — your journey, your strength, your light.", bloom: "You start the 11 days feeling seen, valued and awake.", icon: Heart },
  { name: "Spiritual Wellbeing", text: "Deepen your connection with the Divine through stillness and devotion.", bloom: "Peace becomes a place you can return to daily.", icon: Flower2 },
  { name: "Physical Wellbeing & Healthy Nutrition", text: "Nourish your body with conscious food and loving movement.", bloom: "More energy, better sleep, a body you feel at home in.", icon: PersonStanding },
  { name: "Joyous Organised Home", text: "Transform your home into a calm, joyful space, little by little.", bloom: "30 minutes of karma seva replaces overwhelm.", icon: House },
  { name: "Technology for Good", text: "Use technology as a servant of your purpose, never its master.", bloom: "Your phone supports your vision instead of stealing it.", icon: Laptop },
  { name: "Vital Force — Emotional Wellbeing", text: "Tend your emotions and life-force with compassion and awareness.", bloom: "You respond with calm where you once reacted.", icon: Zap },
  { name: "Divine Routines", text: "Morning and evening rituals that anchor your days in peace.", bloom: "Your routine is created by you, for the life you want.", icon: Sunrise },
  { name: "Harmony in Relationships", text: "Loving communication and connection with the hearts around you.", bloom: "Conversations become conscious soul interactions.", icon: HeartHandshake },
  { name: "Passions, Skills & Joy of Learning", text: "Reawaken what you love and grow the gifts you were given.", bloom: "Your passions return to your calendar — and your heart.", icon: BookOpen },
  { name: "Service & Legacy", text: "Live your dharma through service that blesses beyond your home.", bloom: "Your life begins to leave the legacy you dream of.", icon: Globe },
  { name: "Financial Abundance", text: "A peaceful, purposeful relationship with money and abundance.", bloom: "Clarity and confidence replace money worry.", icon: Coins },
  { name: "Your Divine Life Vision", text: "Gather all twelve petals into your one-page vision and signed Divine Promise.", bloom: "You finish with a vision you can live, not just admire.", icon: Rainbow },
];

/* ---------- stories ---------- */

export const beforeAfter = [
  { before: "it was hard to make her 6-year-old sit for anything — and it so often ended in yelling and shouting.", after: "he wanted to show his school achievement, growing aware of things around him.", by: "Mother of a 6-year-old · Rainbow Lotus Quest" },
  { before: "meals only happened in front of a screen. “I thought that I can’t change that.”", after: "“Nowadays my son is eating without screen time… now it has happened.”", by: "Mother of a 4-year-old · Personal guidance" },
  { before: "last year, her son showed no interest in gratitude at all.", after: "by Day 8 he was doing all the activities — “way better” — and she was grateful for the changes she saw in him.", by: "Mother · Rainbow Lotus Quest, Day 8" },
];

export const stories = [
  { quote: "I was never this peaceful and calm after my deliveries. I started chanting Om with my toddlers daily, and I can sense it’s calming their souls too. I started exercising first thing in the morning, and my sleep improved a lot.", by: "Divine Sister & mother of toddlers", context: "After her journey with Rajalaxmi" },
  { quote: "It brought my peace back.", by: "Divine Sister", context: "Divine Sisters Life Vision Journey" },
  { quote: "Nowadays my son is eating without screen time. Thank you a lot for your support and guidance. I thought that I can’t change that, but now it has happened because of you.", by: "Mother of a 4-year-old", context: "Personal guidance" },
  { quote: "After the 11-day Life Vision Journey, some petals instantly pulled me to work more: morning and night routine, meal planning for an entire week… Organising home always was my struggle — now I keep 30 minutes every day as karma seva. I am happy that I could move in a positive way instead of losing hope.", by: "Divine Sister", context: "After completing the 11-day journey" },
  { quote: "I feel stronger, more energised and much more in tune with my body.", by: "Divine Sister", context: "Divine Sisters Life Vision Journey" },
  { quote: "Since our 11-day journey, I’ve become more conscious of every little conversation and soul interaction in my day-to-day life… I’ve started a separate space in my journal to capture these little soul learnings. I will carry on this ritual for my lifetime.", by: "Divine Sister", context: "After the 11-day journey" },
  { quote: "I am a blessed soul, I am growing, I am consistent, and I trust the process.", by: "Divine Sister", context: "Day 1 of the journey" },
];

export const checkoutStories = [
  { quote: "I was never this peaceful and calm after my deliveries. I started chanting Om with my toddlers daily, and I can sense it’s calming their souls too.", by: "Divine Sister & mother of toddlers" },
  { quote: "Nowadays my son is eating without screen time. I thought that I can’t change that, but now it has happened because of you.", by: "Mother of a 4-year-old" },
  { quote: "It brought my peace back.", by: "Divine Sister · Life Vision Journey" },
  { quote: "We as a family created so much joy… this journey has been so valuable in helping both me and my kids reflect on our vision.", by: "Divine Sister & mother · family vision journey" },
];

/* ---------- bonuses ---------- */

export const bonuses: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Lotus Star Chart", text: "Watch each of the 12 petals bloom, with Day 1 and Day 11 petal scores so you can see the change with your own eyes.", icon: Star },
  { title: "Daily Quest Cards", text: "One playful quest card for each day — small, joyful missions children beg to continue, done for you and ready to open.", icon: WalletCards },
  { title: "Badges & Light Points", text: "Quest cards earn badges and Light Points on the Lotus Star Chart — the playful engine that keeps little hearts coming back each evening.", icon: Medal },
  { title: "Champion Certificate", text: "Your child’s proud moment on completing the Quest — claim it with a photo of the finished Lotus Star Chart, no child’s face required.", icon: Award },
  { title: "Divine Community", text: "Share your wins, celebrate other families, and feel held on the days motivation dips. Community encouragement is included with every journey.", icon: Users },
];

/* ---------- FAQ ---------- */

export const faqs = [
  { q: "Which journey should I choose — children, sisters, or the bundle?", a: "If your heart is calling for your child, begin with The Rainbow Lotus Quest (₹2,999). If you are longing for your own peace and clarity, choose Divine Sisters Life Vision (₹2,999). Many mothers love both together for ₹4,999 (saving ₹999), because when mother and child grow the same petals at the same time, the whole home changes language." },
  { q: "What age is the Rainbow Lotus Quest for?", a: "Ages 3+. The workbook is designed for Little Explorers (5–7) and Big Explorers (8–12), and little ones aged 3–4 join parent-led, enjoying the stories, cards and stars with you beside them." },
  { q: "How much time does it take each day?", a: "About ten happy minutes a day — one short video lesson, one workbook page or quest card, and one small celebration. Everything is done for you and self-paced, so a busy day simply means the petal waits for tomorrow." },
  { q: "Is it live? What if we miss a day?", a: "Both journeys are fully self-paced with recorded video lessons. There are no fixed class times to miss — begin any day, pause for a busy week, and return when your home is ready. The petals wait patiently for you." },
  { q: "Is there WhatsApp support?", a: "The self-paced journeys do not include personal WhatsApp support — this is how Rajalaxmi keeps the special price gentle for every family. You are never alone, though: every journey includes the free Divine Community to share wins and encouragement. Personal support lives in her 1:1 coaching." },
  { q: "I’m not a mother. Is Divine Sisters for me?", a: "Yes, Divine Sister. The journey is for women in every season — routines, home, relationships, purpose, money and spiritual wellbeing. Mothers love it, and so do women walking their own path." },
  { q: "How do I join, and how do I receive the journey?", a: "Tap any join button to open the checkout page, choose your journey, and pay securely (UPI, cards or PayPal once live payments are connected). The journeys are digital — video lessons and downloadable workbook and cards — so you can begin from anywhere in the world. Questions first? DM @rainbowholysticfoundation on Instagram." },
  { q: "What if it doesn’t work for us? Is there a refund?", a: "As digital journeys, all sales are final and we do not offer refunds — please join with a whole heart. And if you ever face an access problem, message us and we will fix it for you. That is our promise." },
  { q: "We already struggle with screens and food. Will this help?", a: "Those are two of our most-loved petals: Screen Smart and Rainbow Plate. Families have shared wins like a 4-year-old eating without screens after Rajalaxmi’s guidance. For a deeper dive into conscious eating, the Rainbow Plate Course is offered at checkout for ₹1,999 (regular ₹3,999)." },
];
