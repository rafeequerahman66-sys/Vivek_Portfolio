import { dearStudents, footage, pennuCase, type Video } from "./videos";

export type Film = {
  title: string;
  director: string;
  cast: string;
  /** Director of Photography as credited by the production. */
  dop: string | null;
  /** Theatrical release year. null until confirmed. */
  year: string | null;
  /** Vivek's exact credit on this film. null until confirmed. */
  role: string | null;
  trailer: Video | null;
};

export const filmography: Film[] = [
  { title: "Footage", director: "Saiju Sreedharan", cast: "Manju Warrier, Vishak Nair, Gayathri Ashok", dop: "Shinoz", year: "2024", role: null, trailer: footage },
  { title: "Dear Students", director: "George Philip Roy, Sandeep Kumar", cast: "Nivin Pauly, Nayanthara", dop: "Anend C Chandran, Shinoz", year: null, role: null, trailer: dearStudents },
  { title: "Pennu Case", director: "Febin Sidharth", cast: "Nikhila Vimal, Hakim Shajahan, Aju Varghese", dop: "Shinoz", year: "2026", role: null, trailer: pennuCase },
  { title: "Munpe", director: "Saiju Sreedharan", cast: "Tovino Thomas, Vinay Forrt, Vijayaraghavan", dop: "Shinoz", year: null, role: null, trailer: null },
];
