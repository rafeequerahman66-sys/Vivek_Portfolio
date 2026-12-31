export type Video = {
  id: string;
  start?: number;
  title: string;
  category: string;
  /** Only when verified. */
  year?: string;
  /** Only when verified. */
  role?: string;
  /** Which YouTube frame to show: 1-3 are clean stills, "default" is the designed thumbnail. */
  still: 1 | 2 | 3 | "default";
  /** Scale that crops the letterbox bars out of the still. */
  zoom?: number;
  /** Horizontal focus in percent, for narrow crops. Defaults to the centre. */
  focus?: number;
  /** false when YouTube has no 1280px thumbnail for it, only 640px. */
  hdThumbnail?: boolean;
  /** false when the owner has disabled embedding, so the link opens YouTube. */
  embed?: boolean;
};

/** A project on the Selected Work stage, with its official artwork or best frame. */
export type StageProject = Video & {
  art: string;
  /** 2:3 poster for portrait screens. */
  poster?: string;
};

export const watchUrl = (v: Pick<Video, "id" | "start">) =>
  `https://www.youtube.com/watch?v=${v.id}${v.start ? `&t=${v.start}s` : ""}`;

export const stillUrl = (v: Pick<Video, "id" | "still">) =>
  `https://i.ytimg.com/vi/${v.id}/maxres${v.still}.jpg`;

/** The thumbnail published on YouTube, title artwork included. */
export const thumbnailUrl = (v: Pick<Video, "id" | "hdThumbnail">) =>
  `https://i.ytimg.com/vi/${v.id}/${v.hdThumbnail === false ? "sd" : "maxres"}default.jpg`;

// Roles and years below come from the credits published with each video on YouTube.
export const footage: Video = { id: "sX48jFi-X9U", start: 36, title: "Footage", category: "Malayalam feature film", year: "2024", still: 1, zoom: 1.1 };
export const dearStudents: Video = { id: "x8P484NvOnk", title: "Dear Students", category: "Malayalam feature film", still: 1, zoom: 1.37 };
export const pennuCase: Video = { id: "BlJqxLjDMns", title: "Pennu Case", category: "Malayalam feature film", year: "2026", still: 3, zoom: 1.13, focus: 22 };
const chennaiPonnu: Video = { id: "6ZnWMzLcrHE", title: "Chennai Ponnu", category: "Music video", year: "2025", role: "Associate Cinematographer", still: 3, zoom: 1.37 };
const parvathy: Video = { id: "deHLahtDdHM", start: 53, title: "Parvathy", category: "Malayalam short film", year: "2017", role: "Director of Photography", still: 1, zoom: 1.28, focus: 88, hdThumbnail: false };
export const inam: Video = { id: "BOEOWdp0DYA", start: 2, title: "Inam", category: "Malayalam short film", year: "2017", role: "Cinematography, with Avinash P Chandran", still: 2, zoom: 1.37 };
const ulnenjile: Video = { id: "bSTINlyexTE", start: 712, title: "Ulnenjile", category: "Malayalam short film", year: "2024", role: "Cinematographer, with Vinu Vikram & Sekharaj Sekharan", still: 2, zoom: 1.37, focus: 30, embed: false };
const kallavandi: Video = { id: "WVbVuxYTuxA", title: "Kallavandi", category: "Malayalam short film", year: "2020", role: "Cinematography", still: 2, zoom: 1.37, hdThumbnail: false };

export const selectedWork: StageProject[] = [
  { ...footage, art: "/work/footage.jpg", poster: "/posters/footage.jpg" },
  { ...dearStudents, art: "/work/dear-students.jpg", poster: "/posters/dear-students.jpg" },
  { ...pennuCase, art: "/work/pennu-case.jpg", poster: "/posters/pennu-case.jpg" },
  { ...chennaiPonnu, art: "/work/chennai-ponnu.jpg" },
  { ...parvathy, art: "/work/parvathy.jpg" },
];
export const musicAndShorts = [chennaiPonnu, inam, ulnenjile, parvathy, kallavandi];

export const orangeHealth: Video = { id: "4eutd74K_b8", title: "Our eMedics. Our Stars.", category: "Orange Health Labs", still: 1 };

const bwc = "Breakfast with Champions";
/** Photos are 1080p frames from the episodes, the highest quality published. */
export const champions: (Omit<Video, "still"> & { photo: string })[] = [
  { id: "rY7qab1e6qw", title: "Rahul Dravid", category: `${bwc}, S9 E5`, photo: "/champions/rahul-dravid.jpg" },
  { id: "KrAuggjzV9w", title: "Shafali Verma", category: `${bwc}, S9 E6`, photo: "/champions/shafali-verma.jpg", focus: 65 },
  { id: "lu0-4dGhRNE", start: 7, title: "Arshdeep Singh", category: `${bwc}, S9 E2`, photo: "/champions/arshdeep-singh.jpg" },
  { id: "NXBbU5Olggw", start: 313, title: "Abhishek Sharma", category: `${bwc}, S9 E1`, photo: "/champions/abhishek-sharma-wide.jpg" },
];

export const podcasts: Video[] = [
  { id: "nWt7xr4yK8I", title: "Digital Identity: Agents vs Humans", category: "Rebecca Port, Okta", still: "default" },
  { id: "G71YHYnxJSE", title: "How to Learn with the New Rules of AI", category: "Peeyush Ranjan", still: "default" },
  { id: "RXVysfTfLTU", title: "Building for a Billion", category: "Paroma Chatterjee, Revolut", still: "default" },
  { id: "mRzFo2O2hp4", title: "Everyday Care, Global Scale", category: "Dr. Rajesh Puneyani, Kenvue", still: "default" },
  { id: "aTK95ETRnxg", title: "The 7-Eleven Playbook", category: "From GCC to global growth hub", still: "default" },
  { id: "eDHxchzMRAY", title: "Data to Decisions with AI", category: "Pankaj Rai", still: "default" },
  { id: "TMTcFqtu1fw", title: "Karnataka’s Billion Dollar Playbook", category: "Sanjeev Gupta", still: "default" },
  { id: "Ugqz_Fuw7Uw", title: "The GCC Revolution of India", category: "Lalit Ahuja", still: "default" },
  { id: "EtjjAmPeUv8", title: "Tech, Trade & Trust", category: "Ewout de Wit", still: "default" },
  { id: "5y6zuB2KB-8", title: "Air Conditioning to AI", category: "Inside Carrier’s GCC playbook", still: "default" },
];

/** Self-hosted brand films (from Vivek's Drive). Names are the ones on the product. */
export const brandFilms = [
  { src: "/video/darren-clark", title: "Darren Clark", category: "Watch film", wide: true },
  { src: "/video/mont-neo-1", title: "Mont Neo", category: "Watch film 01", wide: false },
  { src: "/video/mont-neo-2", title: "Mont Neo", category: "Watch film 02", wide: false },
  { src: "/video/mont-neo-3", title: "Mont Neo", category: "Watch film 03", wide: false },
];

/** Named clients, shown as text only. */
export const brandClients = ["Orange Health Labs", "TIME Watches"];
