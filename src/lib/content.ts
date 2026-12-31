/**
 * Site copy from the client's Muse landing page (version of 28 December 2026).
 * Lists live here; the longer paragraphs are in components/home. Prices, products and
 * testimonials come from the shop admin (see products.ts).
 */
import {
  Apple, Award, Backpack, Bath, BookOpen, Coffee, Coins, Flower2, Globe, Heart,
  HeartHandshake, House, Laptop, Medal, Moon, PersonStanding, Rainbow, Star,
  Sunrise, TreeDeciduous, Users, Utensils, WalletCards, Zap, type LucideIcon,
} from "lucide-react";

export const INSTAGRAM = {
  handle: "@rainbowholysticfoundation",
  url: "https://www.instagram.com/rainbowholysticfoundation",
};

/* ---------- products ---------- */

type StartingProduct = { name: string; description: string; price: number; regularPrice: number | null; offerPrice: number | null };

/**
 * The same starting details as the shop admin. They show only while the shop can't be
 * reached. To change a price or a description, use the admin, not this file.
 */
export const startingProducts: Record<"quest" | "sisters" | "bundle" | "ebook" | "plate", StartingProduct> = {
  quest: {
    name: "The Rainbow Lotus Quest", price: 2999, regularPrice: 4999, offerPrice: null,
    description: "An 11-day Divine Children Life Vision Journey for ages 3+ — 12 life skills through play, badges and joyful Team Quests.",
  },
  sisters: {
    name: "Divine Sisters Life Vision Journey", price: 2999, regularPrice: 4999, offerPrice: null,
    description: "Your own 11 days across the twelve petals — from celebrating you to financial abundance and spiritual wellbeing.",
  },
  bundle: {
    name: "The Family Bundle (both journeys)", price: 4999, regularPrice: 5998, offerPrice: null,
    description: "Your child’s Rainbow Lotus Quest + your Divine Sisters Life Vision — 11 self-paced days each, petal by petal.",
  },
  ebook: {
    name: "Ayurveda Ebook & Activity Book", price: 333, regularPrice: null, offerPrice: 299,
    description: "A 53-page Ayurveda ebook and activity book to deepen your family’s conscious eating and daily rhythms — the perfect companion to the Rainbow Plate petal.",
  },
  plate: {
    name: "The Rainbow Plate Course", price: 3999, regularPrice: null, offerPrice: 1999,
    description: "Go deeper on conscious eating: 9 habits with 9 badges, video lessons, rainbow nutrition guides and the My Happy Plate! workbook — a life skill your child can practise at their very next meal.",
  },
};

/** The three price cards, the child's journey first. Amounts are added in products.ts. */
export const plans: { id: "quest" | "sisters" | "bundle"; audience: string; title: string; text: string; cta: string; included: string[] }[] = [
  {
    id: "quest",
    audience: "For your divine child · Ages 3+",
    title: "The Rainbow Lotus Quest",
    text: "Your divine child was born divine. An 11-day awareness programme — body, plate, feelings, space, technology, sleep, routines, relationships, learning, money, contribution and inner light — in about ten happy minutes a day.",
    cta: "Begin Your Divine Child’s Journey",
    included: [
      "Video lessons on all 12 life-skill petals",
      "Rainbow Lotus activity journal / workbook (Little Explorers 5–7 · Big Explorers 8–12 · parent-led 3–4)",
      "11 days of quest cards with badges & Light Points",
      "Lotus Star Chart with Day 1 & Day 11 petal scores, so you can see the change",
      "Real examples from Rajalaxmi’s home",
      "Champion Certificate on completion",
      "Free Divine Community to share your wins",
    ],
  },
  {
    id: "bundle",
    audience: "The complete journey",
    title: "Roots & Bloom — Family Bundle",
    text: "Divine mother and divine child, side by side, for 11 days. Water your roots first; your divine child blooms in your shade. Both journeys together — the full picture.",
    cta: "Journey Together",
    included: [
      "Everything in The Rainbow Lotus Quest for your divine child",
      "Everything in Divine Sisters Life Vision for you",
      "One shared language of blessing — calm, gratitude, unconditional love & joy",
      "Free Divine Community for your divine family’s wins",
    ],
  },
  {
    id: "sisters",
    audience: "For Divine Sisters",
    title: "Divine Sisters Life Vision",
    text: "Welcome, Divine Sister. Eleven days. Twelve petals. Tiny, tiny steps with joy. Awaken the divine woman within — calm within, joyful routines, loving relationships and inner light. Begin now; your divine family grows in your shade.",
    cta: "Begin My Journey",
    included: [
      "Recorded video lessons for all 11 days",
      "Journey workbook & day cards for every petal",
      "Divine routines, joyous home & harmony in relationships",
      "Technology for good & financial abundance",
      "Your one-page Divine Life Vision & signed Divine Promise",
      "Free Divine Community to share your wins",
    ],
  },
];

/* ---------- navigation ---------- */

export const nav = [
  { label: "The Quest", href: "/#journeys" },
  { label: "12 Petals", href: "/#petals" },
  { label: "Stories", href: "/#stories" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

/* ---------- your divine child ---------- */

export const heroQuote = {
  quote: "It was hard to make him sit for anything… now he wants to show his school achievement, growing aware of things around him.",
  by: "Mother of a 6-year-old · Rainbow Lotus Quest",
};

export const dayEleven: { title: string; text: string; petals: string; icon: LucideIcon }[] = [
  { title: "Body, plate & feelings", text: "How my body feels. What belongs on my plate. What I am feeling inside — named with awareness and love.", petals: "Physical wellbeing · Nutrition · Emotions", icon: PersonStanding },
  { title: "Energised days, peaceful nights", text: "Productive, energised morning routines and calm night routines. Care for my space and my things. Restorative sleep.", petals: "Joyous home · Divine routines · Sleep", icon: Sunrise },
  { title: "Learning, abundance & inner light", text: "Joy of learning. Saving and financial abundance. Technology used creatively. Loving relationships, contribution and spiritual wellbeing.", petals: "Learning · Money · Inner light", icon: Flower2 },
];

export const awakens: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "How my body feels", text: "Movement, energy and care for the body they live in.", icon: PersonStanding },
  { title: "What belongs on my plate", text: "A balanced, colourful plate, eaten with gratitude.", icon: Apple },
  { title: "What I am feeling inside", text: "Feelings named, understood and held with love.", icon: Heart },
  { title: "Care for my space & things", text: "Joyous home space, belongings cared for with pride.", icon: House },
  { title: "Morning & night routines", text: "Energised mornings, peaceful nights, restorative sleep.", icon: Sunrise },
  { title: "Joy of learning", text: "Curiosity, wonder and delight in growing.", icon: BookOpen },
  { title: "Saving & abundance", text: "Financial wisdom — saving, choosing, valuing.", icon: Coins },
  { title: "Technology, creatively", text: "Good use of technology — wise, creative, purposeful.", icon: Laptop },
  { title: "Loving relationships", text: "Harmony, compassion and unconditional love at home.", icon: HeartHandshake },
  { title: "Contribution", text: "Giving, sharing and caring for the world around them.", icon: Globe },
  { title: "Inner light", text: "Spiritual wellbeing — connected with the divine life within.", icon: Flower2 },
  { title: "Connected with Mother Nature", text: "Sun, tree, rainbow and lotus — earth, water, fire, air and space in everyday life.", icon: TreeDeciduous },
];

export const blessings = [
  "How are you feeling today?", "Is your plate balanced?", "Are you using technology wisely?",
  "Do you think you are using water wisely?", "Can you feel the sun shining within you today?", "What is Mother Nature teaching us today?",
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
 * Shown until a testimonial with a video link is added in the shop admin.
 * Captions stay anonymous: role, child's age and programme only, no names.
 * The Day 11 family video needs the parent's permission. */
export const videoStories: { label: string; title: string; quote: string; by: string; image: "children" | "sisters" | "bridge" }[] = [
  { label: "Divine Children", title: "Divine Children family testimonial", quote: heroQuote.quote, by: "Mother of a 6-year-old · Rainbow Lotus Quest", image: "children" },
  { label: "Divine Sisters", title: "Divine Sisters testimonial", quote: "It brought my peace back.", by: "Divine Sister · Life Vision Journey", image: "sisters" },
  { label: "Day 11 family", title: "Day 11 family vision testimonial", quote: "We as a family created so much joy… this journey has been so valuable in helping both me and my kids reflect on our vision.", by: "Mother & children · Family Bundle, Day 11", image: "bridge" },
];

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
  "A free Divine Community to share wins and feel held by other divine families",
];
export const forYouIf = [
  "You long for calmer mornings, kinder words and joyful routines at home",
  "You want life skills — food, feelings, screens, sleep, money, kindness — taught with love",
  "You can give about ten happy minutes a day, at your own pace",
  "You want to grow alongside your child, not just instruct them",
  "You feel the divine life within your divine family, and long to live awake to it — with gratitude, compassion and inner light",
];

/* ---------- how it works ---------- */

export const steps = [
  { title: "Watch & awaken", text: "One short recorded video lesson for the day’s petal — noticing the divine life in that part of your day. Pause anytime, watch when your home is quiet." },
  { title: "Play, write & reflect", text: "Open that day’s workbook page or quest card. Little ones draw and colour; older children and Divine Sisters write, plan and reflect with gratitude." },
  { title: "Celebrate the light", text: "Earn badges and Light Points, colour the Lotus Star Chart, and share your win — and your inner light — with the free Divine Community." },
];

export const days: { title: string; icon: LucideIcon }[] = [
  { title: "Celebrate you", icon: Heart },
  { title: "Spiritual Awakening", icon: Flower2 },
  { title: "Physical Wellbeing & Healthy Nutrition", icon: PersonStanding },
  { title: "Joyous Home Space", icon: House },
  { title: "Technology for Good", icon: Laptop },
  { title: "Emotional Wellbeing", icon: Zap },
  { title: "Divine Routines & Restorative Sleep", icon: Sunrise },
  { title: "Harmony in Relationships", icon: HeartHandshake },
  { title: "Joy of Learning", icon: BookOpen },
  { title: "World Contribution", icon: Globe },
  { title: "Financial Abundance", icon: Coins },
];

export const moments: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "At breakfast", text: "One gratitude for the divine life in your food, one rainbow colour on the plate.", icon: Sunrise },
  { title: "After school", text: "The day’s quest card instead of straight to a screen.", icon: Backpack },
  { title: "At the family meal", text: "Conscious eating, together, screens away.", icon: Utensils },
  { title: "Before bath time", text: "Feelings Weather — name the day’s weather in the heart.", icon: Bath },
  { title: "At bedtime", text: "A story, a prayer, gratitude for the day, one star on the Lotus Chart.", icon: Moon },
  { title: "Your quiet cup of tea", text: "Divine Sister, your own page, your own petal, your own inner light.", icon: Coffee },
];

export const ages = [
  { age: "Ages 3–4", title: "You nurture with your words", text: "Stories, songs, quest cards and stars with you beside them — first gentle awareness of their inner light. Short, playful, full of cuddles." },
  { age: "Ages 5–7", title: "Your child explores with you", text: "Little Explorers draw, colour and stick in the Rainbow Lotus workbook — a grown-up can read the words aloud." },
  { age: "Ages 8–12", title: "Reflects, chooses and leads", text: "Big Explorers write, plan and take on the challenge, with extra bits for curious, capable minds." },
];

/* ---------- the twelve petals ---------- */

export const petalColors = [
  "#d92f45", "#d9620c", "#b07d00", "#5a942f", "#2a8a48", "#178577",
  "#1f7fb5", "#4a6fd4", "#6a4fc4", "#9b3fa0", "#c2185b", "#d8437a",
];

export type Petal = { name: string; text: string; bloom: string; icon: LucideIcon };

export const childPetals: Petal[] = [
  { name: "Physical Wellbeing", text: "A strong, joyful body that loves to move, stretch and play every day.", bloom: "Your child asks for movement and outdoor play on their own.", icon: PersonStanding },
  { name: "Healthy Nutrition", text: "Conscious eating with colours — the Rainbow Plate, with gratitude for the divine life in every food that helps the body shine.", bloom: "“Is your plate balanced?” Mealtimes become colourful, grateful and aware.", icon: Apple },
  { name: "Emotional Wellbeing", text: "Naming feelings like weather — sunny, cloudy, stormy — with awareness, and learning they always pass while the inner light remains.", bloom: "Feelings get words — “How are you feeling today?” — and bonding blossoms.", icon: Heart },
  { name: "Joyous Home Space", text: "Keeping their own little space neat, organised and full of pride.", bloom: "Bag, shoes and books find their home without reminders.", icon: House },
  { name: "Technology for Good", text: "Good use of technology — choosing screens wisely instead of being chosen by them.", bloom: "“Are you using technology wisely?” becomes your shared language.", icon: Laptop },
  { name: "Restorative Sleep", text: "Gentle evening rhythms that help the body and mind rest deeply.", bloom: "Bedtime becomes a peaceful ritual of gratitude and inner light.", icon: Moon },
  { name: "Divine Routines", text: "Morning and evening routines that make the whole day flow with joy.", bloom: "Mornings start with purpose instead of rushing.", icon: Sunrise },
  { name: "Harmony in Relationships", text: "Seeing the divine life in family, friends and all beings — with compassion, gratitude and loving words.", bloom: "Gratitude becomes a daily way of seeing, not a forced “thank you”.", icon: HeartHandshake },
  { name: "Joy of Learning", text: "Questions, wonder and a curious mind that loves to explore.", bloom: "Homework and reading meet curiosity instead of resistance.", icon: BookOpen },
  { name: "Financial Abundance", text: "First financial wisdom — saving, choosing and valuing what we have.", bloom: "Your child understands saving before spending.", icon: Coins },
  { name: "World Contribution", text: "Helping hands and service at home — small hands that love to contribute.", bloom: "Helping becomes pride, not a chore.", icon: Globe },
  { name: "Spiritual Awakening", text: "My inner light — prayer, stillness and awareness of the divine life within me, in my home and in all beings.", bloom: "A calm inner light your child can return to, always.", icon: Flower2 },
];

export const sisterPetals: Petal[] = [
  { name: "Celebrate You", text: "Begin by honouring the woman you are — your journey, your strength, your light.", bloom: "You start the 11 days feeling seen, valued and awake.", icon: Heart },
  { name: "Spiritual Awakening", text: "Awaken awareness of the divine life within you — deepen your connection with the Divine through stillness, gratitude and devotion.", bloom: "Peace and inner light become a place you can return to daily.", icon: Flower2 },
  { name: "Physical Wellbeing & Healthy Nutrition", text: "Nourish your body with conscious food and loving movement.", bloom: "More energy, better sleep, a body you feel at home in.", icon: PersonStanding },
  { name: "Joyous Home Space", text: "Transform your home into a calm, joyful space, little by little.", bloom: "Small daily organising replaces overwhelm.", icon: House },
  { name: "Technology for Good", text: "Use technology as a servant of your purpose, never its master.", bloom: "Your phone supports your vision instead of stealing it.", icon: Laptop },
  { name: "Emotional Wellbeing", text: "Tend your emotions and life-force with compassion and awareness.", bloom: "You respond with calm where you once reacted.", icon: Zap },
  { name: "Divine Routines & Restorative Sleep", text: "Morning and evening rituals that anchor your days in peace — including restorative sleep.", bloom: "Your routine is created by you, for the life you want.", icon: Sunrise },
  { name: "Harmony in Relationships", text: "Loving communication and connection with the hearts around you.", bloom: "Conversations become conscious soul interactions.", icon: HeartHandshake },
  { name: "Joy of Learning", text: "Reawaken what you love and grow the gifts you were given.", bloom: "Your passions return to your calendar — and your heart.", icon: BookOpen },
  { name: "World Contribution", text: "Live your dharma through service and legacy that bless beyond your home.", bloom: "Your life begins to leave the legacy you dream of.", icon: Globe },
  { name: "Financial Abundance", text: "A peaceful, purposeful relationship with money and abundance.", bloom: "Clarity and confidence replace money worry.", icon: Coins },
  { name: "Your Divine Life Vision", text: "Gather all twelve petals into your one-page vision and signed Divine Promise — a life lived awake to the divine within.", bloom: "You finish with a vision you can live, not just admire.", icon: Rainbow },
];

/* ---------- stories ---------- */

/** Mothers' stories from the page itself. Ones added in the shop admin join them when the author starts with "Mother". */
export const littleWins = [
  { quote: `“${heroQuote.quote}”`, by: "Mother of a 6-year-old", context: "Rainbow Lotus Quest" },
  { quote: "Her daughter looked forward to the evening petal each day.", by: "Mother", context: "Rainbow Lotus Quest" },
  { quote: "Last year her son showed no interest in gratitude. By Day 8, he was doing every activity.", by: "Mother", context: "Rainbow Lotus Quest · Day 8, Harmony in Relationships" },
  { quote: "Improvements in emotions — structured, playful, colourful tracking made the difference, and her son’s enthusiasm carried her through tired days.", by: "Mother", context: "Rainbow Lotus Quest" },
  { quote: "“We as a family created so much joy… this journey has been so valuable in helping both me and my kids reflect on our vision.”", by: "Mother & children", context: "Family Bundle · Day 11" },
];

/** Shown only while the shop can't be reached. Otherwise testimonials come from the admin. */
export const stories = [
  { quote: "I was never this peaceful and calm after my deliveries. I started chanting Om with my toddlers daily, and I can sense it’s calming their souls too. I started exercising first thing in the morning, and my sleep improved a lot.", by: "Divine Sister & mother of toddlers", context: "After her journey with Rajalaxmi" },
  { quote: "It brought my peace back.", by: "Divine Sister", context: "Divine Sisters Life Vision Journey" },
  { quote: "Nowadays my son is eating without screen time. Thank you a lot for your support and guidance. I thought that I can’t change that, but now it has happened because of you.", by: "Mother of a 4-year-old", context: "Personal guidance" },
  { quote: "After the 11-day Life Vision Journey, some petals instantly pulled me to work more: morning and night routine, meal planning for an entire week… Organising home always was my struggle — now I keep 30 minutes every day as karma seva. I am happy that I could move in a positive way instead of losing hope.", by: "Divine Sister", context: "After completing the 11-day journey" },
  { quote: "I feel stronger, more energised and much more in tune with my body.", by: "Divine Sister", context: "Divine Sisters Life Vision Journey" },
  { quote: "Since our 11-day journey, I’ve become more conscious of every little conversation and soul interaction in my day-to-day life… I’ve started a separate space in my journal to capture these little soul learnings. I will carry on this ritual for my lifetime.", by: "Divine Sister", context: "After the 11-day journey" },
  { quote: "I am a blessed soul, I am growing, I am consistent, and I trust the process.", by: "Divine Sister", context: "Day 1 of the journey" },
];

/* ---------- bonuses ---------- */

export const bonuses: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Lotus Star Chart", text: "Watch each of the 12 petals bloom, with Day 1 and Day 11 petal scores so you can see the change with your own eyes.", icon: Star },
  { title: "Daily Quest Cards", text: "One playful quest card for each day — small, joyful missions children beg to continue, done for you and ready to open.", icon: WalletCards },
  { title: "Badges & Light Points", text: "Quest cards earn badges and Light Points on the Lotus Star Chart — the playful engine that keeps little hearts coming back each evening.", icon: Medal },
  { title: "Champion Certificate", text: "Your divine child’s proud moment on completing the Quest — claim it with a photo of the finished Lotus Star Chart, no child’s face required.", icon: Award },
  { title: "Divine Community", text: "Share your wins, celebrate other divine families, and feel held on the days motivation dips. Community encouragement is included with every journey.", icon: Users },
];

/* ---------- FAQ ---------- */

type FaqPrices = { quest: string; sisters: string; bundle: string; saving: string | null; plate: string; plateFull: string | null };

export const faqs = (price: FaqPrices) => [
  { q: "Which journey should I choose — children, sisters, or the bundle?", a: `The Rainbow Lotus Quest (${price.quest}) nurtures your divine child through 11 days of awareness. Both journeys together (${price.bundle}${price.saving ? `, save ${price.saving}` : ""}) give you the complete picture — roots and bloom, because when you water your roots, your divine child blooms in your shade. Divine Sisters Life Vision (${price.sisters}) is your own 11 days to awaken the divine woman within. Begin today, with love.` },
  { q: "What do you mean by “divine life awareness”?", a: "It is the heart of every journey: noticing the divine life already within your divine child, yourself and your home — and living awake to it through gratitude, compassion, stillness and conscious choices. The practical petals (food, feelings, screens, sleep, routines, kindness, money) are how that awareness is practised in real daily life. The language is gentle and loving — inner light, gratitude and prayer — so your divine family can receive it in the way that honours your own path." },
  { q: "What age is the Rainbow Lotus Quest for?", a: "Ages 3+. The workbook is designed for Little Explorers (5–7) and Big Explorers (8–12), and little ones aged 3–4 join parent-led, enjoying the stories, cards and stars with you beside them." },
  { q: "How much time does it take each day?", a: "About ten happy minutes a day — one short video lesson, one workbook page or quest card, and one small celebration. Everything is done for you and self-paced — one petal, one joyful step each day." },
  { q: "Is it live? What if we miss a day?", a: "Both journeys are fully self-paced with recorded video lessons. There are no fixed class times to miss. Begin your 11 days today, enjoy one petal each day, and continue where you left off if a day runs full." },
  { q: "Is there WhatsApp support?", a: "The self-paced journeys do not include personal WhatsApp support — this is how Rajalaxmi keeps the special price gentle for every family. You are never alone, though: every journey includes the free Divine Community to share wins and encouragement. Personal support lives in her 1:1 coaching." },
  { q: "How do I join, and how do I receive the journey?", a: "Tap any join button to add your journey to the cart, press Checkout there, and pay securely (UPI, cards or netbanking). The journeys are digital — video lessons and downloadable workbook and cards — so you can begin from anywhere in the world. Questions first? DM @rainbowholysticfoundation on Instagram." },
  { q: "What if it doesn’t work for us? Is there a refund?", a: "As digital journeys, all sales are final and we do not offer refunds — please join with a whole heart. And if you ever face an access problem, message us and we will fix it for you. That is our promise." },
  { q: "Meals and technology feel out of balance. Will this help?", a: `Those are two of our most-loved petals: Technology for Good and Healthy Nutrition (the Rainbow Plate) — awareness brought to screens and to food. Families have shared wins like a 4-year-old eating without screens after Rajalaxmi’s guidance. For a deeper dive into conscious eating, the Rainbow Plate Course is offered at checkout for ${price.plate}${price.plateFull ? ` (regular ${price.plateFull})` : ""}.` },
];
