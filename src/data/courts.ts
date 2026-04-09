import { Court, CourtLiveData } from "@/lib/types";

export const courts: Court[] = [
  { id: 1, name: "Pista 1", type: "outdoor", surface: "cesped_artificial", pricePerSlot: 24 },
  { id: 2, name: "Pista 2", type: "outdoor", surface: "cesped_artificial", pricePerSlot: 24 },
  { id: 3, name: "Pista 3", type: "outdoor", surface: "cesped_artificial", pricePerSlot: 24 },
  { id: 4, name: "Pista 4", type: "outdoor", surface: "cesped_artificial", pricePerSlot: 24 },
  { id: 5, name: "Pista 5", type: "outdoor", surface: "cesped_artificial", pricePerSlot: 24 },
  { id: 6, name: "Pista 6", type: "outdoor", surface: "cesped_artificial", pricePerSlot: 24 },
];

export const CLUB_HOURS = { open: "09:00", close: "22:00" };
export const SLOT_DURATION = 90;

export const courtLiveData: CourtLiveData[] = [
  {
    courtId: 1,
    state: "playing",
    players: [
      { name: "Carlos Hernández", initials: "CH", position: "top-left" },
      { name: "Miguel Pérez", initials: "MP", position: "top-right" },
      { name: "Alejandro Ramos", initials: "AR", position: "bottom-left" },
      { name: "David García", initials: "DG", position: "bottom-right" },
    ],
    time: "19:00 - 20:30",
    category: "2ª",
  },
  {
    courtId: 2,
    state: "matchmaking",
    players: [
      { name: "Laura Méndez", initials: "LM", position: "top-left" },
      { name: "Ana Rodríguez", initials: "AR", position: "top-right" },
      { name: "Pedro Santana", initials: "PS", position: "bottom-left" },
      { name: "Roberto Díaz", initials: "RD", position: "bottom-right" },
    ],
    substitute: "Sofía Torres",
    time: "20:30 - 22:00",
    category: "3ª",
  },
  {
    courtId: 3,
    state: "class",
    players: [
      { name: "Marta López", initials: "ML", position: "top-left" },
      { name: "Elena Vega", initials: "EV", position: "top-right" },
      { name: "Javier Ruiz", initials: "JR", position: "bottom-left" },
      { name: "Sergio Morales", initials: "SM", position: "bottom-right" },
    ],
    coach: "Carlos Martín",
    time: "17:00 - 19:00",
    category: "4ª",
  },
  {
    courtId: 4,
    state: "playing",
    players: [
      { name: "Fernando Gil", initials: "FG", position: "top-left" },
      { name: "Pablo Navarro", initials: "PN", position: "top-right" },
      { name: "Raúl Castro", initials: "RC", position: "bottom-left" },
      { name: "Andrés Molina", initials: "AM", position: "bottom-right" },
    ],
    time: "19:00 - 20:30",
    category: "1ª",
  },
  {
    courtId: 5,
    state: "free",
    players: [],
    time: "20:30 - 22:00",
  },
  {
    courtId: 6,
    state: "matchmaking",
    players: [
      { name: "Cristina Alonso", initials: "CA", position: "top-left" },
      { name: "Isabel Ferrer", initials: "IF", position: "top-right" },
      { name: "", initials: "?", position: "bottom-left" },
      { name: "", initials: "?", position: "bottom-right" },
    ],
    time: "20:30 - 22:00",
    category: "2ª",
  },
];
