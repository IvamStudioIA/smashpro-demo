export interface Court {
  id: number;
  name: string;
  type: "outdoor";
  surface: "cesped_artificial";
  pricePerSlot: number;
}

export type Category = "1ª" | "2ª" | "3ª" | "4ª";
export type PlayerStatus = "activo" | "inactivo" | "alerta_abandono";
export type Frequency = "alta" | "media" | "baja";

export interface Player {
  id: number;
  nombre: string;
  apellido: string;
  categoria: Category;
  estado: PlayerStatus;
  ultimoPartido: string;
  partidosJugados: number;
  frecuencia: Frequency;
  telefono: string;
  email: string;
}

export interface Coach {
  id: number;
  name: string;
  specialty: string;
  slots: string[];
}

export type MatchStatus = "confirmado" | "pendiente" | "incompleto";

export interface MatchPlayer {
  id: number;
  nombre: string;
  apellido: string;
  categoria: Category;
  confirmed: boolean;
}

export interface Match {
  id: number;
  courtId: number;
  date: string;
  time: string;
  categoria: Category;
  status: MatchStatus;
  players: MatchPlayer[];
  substitute?: MatchPlayer;
}

export type SlotType = "libre" | "reserva" | "matchmaking" | "clase" | "mantenimiento";

export interface ScheduleSlot {
  courtId: number;
  day: string;
  time: string;
  type: SlotType;
  players?: { nombre: string; apellido: string }[];
  coach?: string;
}

export interface CourtLiveData {
  courtId: number;
  state: "playing" | "matchmaking" | "class" | "free" | "maintenance";
  players: { name: string; initials: string; position: "top-left" | "top-right" | "bottom-left" | "bottom-right" }[];
  coach?: string;
  substitute?: string;
  time?: string;
  category?: Category;
}
