/** `src` is relative to /public/photography. Add an entry here after dropping the file in. */
export type Photo = { src: string; w: number; h: number; alt: string };
export type PhotoCategory = { id: string; title: string; photos: Photo[] };

const p = (src: string, w: number, h: number, alt: string): Photo => ({ src: `/photography/${src}.jpg`, w, h, alt });

export const photography: PhotoCategory[] = [
  {
    id: "fashion",
    title: "Fashion & Models",
    photos: [
      p("fashion/warmer", 1668, 2000, "Close portrait, eyes veiled by strands of crystal, deep red light"),
      p("fashion/dsc03163", 2000, 1462, "Woman in a dark sari framed by large green leaves"),
      p("fashion/dsc04360", 1810, 2000, "Man in sunglasses rim-lit against a dark shutter, orange blur in the foreground"),
      p("fashion/dsc07629", 1600, 2000, "Black and white portrait of a man leaning in bars of window light"),
      p("fashion/dsc08373", 1600, 2000, "Woman in a blue sari in a dark doorway"),
      p("fashion/dsc03191", 2000, 1600, "Woman in glasses leaning on a car bonnet at night"),
      p("fashion/document", 1508, 2000, "Portrait with a crystal veil and choker against red"),
      p("fashion/dsc04492", 2000, 1500, "Man in sunglasses seated against warm concrete"),
      p("fashion/dsc02758", 1600, 2000, "Man in denim seated high on a wall under violet light"),
      p("fashion/dsc02190", 2000, 1126, "Black and white close-up of a woman with closed eyes"),
      p("fashion/dsc03704", 1600, 2000, "Woman in a yellow printed shirt in soft window light"),
      p("fashion/dsc08463", 1600, 2000, "Woman in a teal sari against a weathered wall"),
    ],
  },
  {
    id: "concerts",
    title: "Concerts & Pubs",
    photos: [
      p("concerts/dsc06407", 1600, 2000, "Vocalist mid-verse under teal and amber stage light"),
      p("concerts/dsc01580", 2000, 1600, "DJ in a red-lit booth, motion blurred by a long exposure"),
      p("concerts/dsc06439", 1600, 2000, "Black and white of a singer raising a microphone overhead"),
      p("concerts/dsc06242", 2000, 1600, "Vocalist shouting into a microphone, close up"),
      p("concerts/dsc06399", 2000, 1600, "Silhouette of a singer against green haze"),
      p("concerts/dsc06456", 1600, 2000, "Keyboard player smiling between coral and blue light"),
      p("concerts/dsc00829", 2000, 1334, "DJ silhouetted by a starburst of light in a club"),
      p("concerts/dsc06421", 1600, 2000, "Black and white of a keyboard player singing"),
      p("concerts/dsc06204", 2000, 1334, "Singer bent over a microphone against white and red screens"),
      p("concerts/dsc06238", 2000, 836, "Vocalist with arms spread wide on stage"),
      p("concerts/dsc01543", 2000, 1600, "DJ at the decks in red and violet light"),
      p("concerts/dsc06231", 2000, 1126, "Bass player in near darkness"),
    ],
  },
  {
    id: "product",
    title: "Product Photography",
    photos: [
      p("product/dsc04233", 1080, 1350, "Apple juice bottle with cut apples in low evening light"),
      p("product/dsc01727", 1498, 2000, "Face wash tube on a wooden plinth against terracotta"),
      p("product/dsc01708", 1946, 2000, "Child’s cream and red dress laid flat among yellow petals"),
      p("product/dsc00302", 2000, 1334, "Soya chunks pack styled with garlic, pepper and spices"),
      p("product/dsc01726", 1888, 2000, "Child’s dress from the back, laid flat among yellow petals"),
    ],
  },
  {
    id: "food",
    title: "Food & Beverage",
    photos: [
      p("food/dsc09139", 2000, 1334, "Spiral potato skewers in close-up"),
      p("food/dsc09103", 2000, 1334, "Spiral potatoes hanging at a street stall"),
    ],
  },
  {
    id: "frames",
    title: "Cinematic Frames",
    photos: [
      p("frames/dsc00309", 2000, 1126, "Red sun setting behind palm silhouettes"),
      p("frames/dsc08289", 2000, 1334, "Man in a patterned shirt standing among trees"),
      p("frames/dsc00164", 2000, 1124, "Grass seed head against a low sun"),
      p("frames/dsc00090", 2000, 1126, "Leaves over water glittering in the sun"),
      p("frames/dsc00077", 2000, 1124, "Tall grass against a pale sky"),
      p("frames/dsc00207", 2000, 1126, "Roadside sign against a soft evening sky"),
    ],
  },
  { id: "real-estate", title: "Real Estate", photos: [] },
  { id: "save-the-date", title: "Save the Date", photos: [] },
];

/** Behind the scenes. Set `src` (e.g. "/bts/01.jpg"), and `project` / `role` when known. */
export const behindTheScenes: { subject: string; src: string | null; project: string | null; role: string | null }[] = [
  { subject: "Camera operation", src: null, project: null, role: null },
  { subject: "On-set cinematography", src: null, project: null, role: null },
  { subject: "Lighting setups", src: null, project: null, role: null },
  { subject: "Film production", src: null, project: null, role: null },
  { subject: "Crew collaboration", src: null, project: null, role: null },
  { subject: "Between takes", src: null, project: null, role: null },
];
