import type { JourneyShop } from "./journeys";
import { rupees } from "./shop";

const price = (product?: { price: number }) => (product ? ` (${rupees(product.price)})` : "");
const plateOffer = (extras: JourneyShop["extras"]) => {
  const plate = extras.find((p) => p.id === "RH-PLATE");
  return plate?.offerPrice ? ` For a deeper dive into conscious eating, the Rainbow Plate Course is offered at checkout for ${rupees(plate.offerPrice)} (regular ${rupees(plate.regularPrice ?? plate.price)}).` : "";
};

/** The prices come from the shop's admin. */
export const faqs = ({ quest, sisters, bundle, saving, extras }: JourneyShop) => [
  {
    q: "Which journey should I choose — children, sisters, or the bundle?",
    a: `If your heart is calling for your child, begin with The Rainbow Lotus Quest${price(quest)}. If you are longing for your own peace and clarity, choose Divine Sisters Life Vision${price(sisters)}. ${
      bundle ? `Many mothers love both together for ${rupees(bundle.price)}${saving ? ` (saving ${rupees(saving)})` : ""}, because when` : "When"
    } mother and child grow the same petals at the same time, the whole home changes language.`,
  },
  { q: "What age is the Rainbow Lotus Quest for?", a: "Ages 3+. The workbook is designed for Little Explorers (5–7) and Big Explorers (8–12), and little ones aged 3–4 join parent-led, enjoying the stories, cards and stars with you beside them." },
  { q: "How much time does it take each day?", a: "About ten happy minutes a day — one short video lesson, one workbook page or quest card, and one small celebration. Everything is done for you and self-paced, so a busy day simply means the petal waits for tomorrow." },
  { q: "Is it live? What if we miss a day?", a: "Both journeys are fully self-paced with recorded video lessons. There are no fixed class times to miss — begin any day, pause for a busy week, and return when your home is ready. The petals wait patiently for you." },
  { q: "Is there WhatsApp support?", a: "The self-paced journeys do not include personal WhatsApp support — this is how Rajalaxmi keeps the special price gentle for every family. You are never alone, though: every journey includes the free Divine Community to share wins and encouragement. Personal support lives in her 1:1 coaching." },
  { q: "I’m not a mother. Is Divine Sisters for me?", a: "Yes, Divine Sister. The journey is for women in every season — routines, home, relationships, purpose, money and spiritual wellbeing. Mothers love it, and so do women walking their own path." },
  { q: "How do I join, and how do I receive the journey?", a: "Tap the button for your journey, log in or sign up, and it is saved in your cart. From there you can check out and pay securely by UPI or card. The journeys are digital — video lessons and downloadable workbook and cards — so you can begin from anywhere in the world. Questions first? DM @rainbowholysticfoundation on Instagram." },
  { q: "What if it doesn’t work for us? Is there a refund?", a: "As digital journeys, all sales are final and we do not offer refunds — please join with a whole heart. And if you ever face an access problem, message us and we will fix it for you. That is our promise." },
  { q: "We already struggle with screens and food. Will this help?", a: `Those are two of our most-loved petals: Screen Smart and Rainbow Plate. Families have shared wins like a 4-year-old eating without screens after Rajalaxmi’s guidance.${plateOffer(extras)}` },
];
