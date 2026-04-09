import { ScheduleSlot } from "@/lib/types";

const DAYS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const TIMES = ["09:00", "10:30", "12:00", "13:30", "15:00", "16:30", "18:00", "19:30", "21:00"];

function generateSchedule(): ScheduleSlot[] {
  const slots: ScheduleSlot[] = [];

  for (const day of DAYS) {
    for (let courtId = 1; courtId <= 6; courtId++) {
      for (const time of TIMES) {
        const hour = parseInt(time.split(":")[0]);
        let type: ScheduleSlot["type"] = "libre";
        let players: ScheduleSlot["players"] | undefined;
        let coach: string | undefined;

        // Peak hours (18:00-22:00) mostly booked
        if (hour >= 18) {
          const rand = Math.random();
          if (rand < 0.45) {
            type = "matchmaking";
            players = [
              { nombre: "Jugador", apellido: "1" },
              { nombre: "Jugador", apellido: "2" },
              { nombre: "Jugador", apellido: "3" },
              { nombre: "Jugador", apellido: "4" },
            ];
          } else if (rand < 0.75) {
            type = "reserva";
            players = [
              { nombre: "Reserva", apellido: "privada" },
            ];
          } else if (rand < 0.85) {
            type = "clase";
            coach = courtId <= 2 ? "Carlos Martín" : courtId <= 4 ? "Marta Díaz" : "David Torres";
            players = [
              { nombre: "Alumno", apellido: "1" },
              { nombre: "Alumno", apellido: "2" },
              { nombre: "Alumno", apellido: "3" },
              { nombre: "Alumno", apellido: "4" },
            ];
          } else {
            type = "libre";
          }
        } else if (hour >= 15) {
          // Afternoon - moderate booking
          const rand = Math.random();
          if (rand < 0.3) {
            type = "reserva";
          } else if (rand < 0.45) {
            type = "matchmaking";
            players = [
              { nombre: "Jugador", apellido: "1" },
              { nombre: "Jugador", apellido: "2" },
              { nombre: "Jugador", apellido: "3" },
              { nombre: "Jugador", apellido: "4" },
            ];
          } else if (rand < 0.55 && (day === "Lun" || day === "Mié")) {
            type = "clase";
            coach = "David Torres";
          } else {
            type = "libre";
          }
        } else {
          // Morning - lower booking
          const rand = Math.random();
          if (rand < 0.15) {
            type = "reserva";
          } else if (rand < 0.25 && (day === "Mar" || day === "Jue" || day === "Sáb")) {
            type = "clase";
            coach = "Marta Díaz";
          } else if (courtId === 6 && day === "Mié" && time === "09:00") {
            type = "mantenimiento";
          } else {
            type = "libre";
          }
        }

        slots.push({ courtId, day, time, type, players, coach });
      }
    }
  }

  return slots;
}

// Generate once and export as static
export const schedule: ScheduleSlot[] = [
  // Hardcoded representative schedule for consistency
  // Monday
  { courtId: 1, day: "Lun", time: "09:00", type: "libre", },
  { courtId: 1, day: "Lun", time: "10:30", type: "reserva", players: [{ nombre: "Carlos", apellido: "Hernández" }] },
  { courtId: 1, day: "Lun", time: "12:00", type: "libre" },
  { courtId: 1, day: "Lun", time: "13:30", type: "libre" },
  { courtId: 1, day: "Lun", time: "15:00", type: "reserva", players: [{ nombre: "Laura", apellido: "Méndez" }] },
  { courtId: 1, day: "Lun", time: "16:30", type: "clase", coach: "David Torres", players: [{ nombre: "Alumno", apellido: "1" }, { nombre: "Alumno", apellido: "2" }] },
  { courtId: 1, day: "Lun", time: "18:00", type: "matchmaking", players: [{ nombre: "Carlos", apellido: "Hernández" }, { nombre: "Miguel", apellido: "Pérez" }, { nombre: "Alejandro", apellido: "Ramos" }, { nombre: "David", apellido: "García" }] },
  { courtId: 1, day: "Lun", time: "19:30", type: "matchmaking", players: [{ nombre: "Laura", apellido: "Méndez" }, { nombre: "Ana", apellido: "Rodríguez" }, { nombre: "Pedro", apellido: "Santana" }, { nombre: "Roberto", apellido: "Díaz" }] },
  { courtId: 1, day: "Lun", time: "21:00", type: "reserva", players: [{ nombre: "Fernando", apellido: "Gil" }] },

  { courtId: 2, day: "Lun", time: "09:00", type: "libre" },
  { courtId: 2, day: "Lun", time: "10:30", type: "libre" },
  { courtId: 2, day: "Lun", time: "12:00", type: "reserva" },
  { courtId: 2, day: "Lun", time: "13:30", type: "libre" },
  { courtId: 2, day: "Lun", time: "15:00", type: "libre" },
  { courtId: 2, day: "Lun", time: "16:30", type: "libre" },
  { courtId: 2, day: "Lun", time: "18:00", type: "matchmaking", players: [{ nombre: "Marta", apellido: "López" }, { nombre: "Elena", apellido: "Vega" }, { nombre: "Javier", apellido: "Ruiz" }, { nombre: "Antonio", apellido: "Fernández" }] },
  { courtId: 2, day: "Lun", time: "19:30", type: "clase", coach: "Carlos Martín", players: [{ nombre: "Cristina", apellido: "Alonso" }, { nombre: "Isabel", apellido: "Ferrer" }, { nombre: "Sofía", apellido: "Torres" }, { nombre: "Manuel", apellido: "Expósito" }] },
  { courtId: 2, day: "Lun", time: "21:00", type: "libre" },

  { courtId: 3, day: "Lun", time: "09:00", type: "libre" },
  { courtId: 3, day: "Lun", time: "10:30", type: "libre" },
  { courtId: 3, day: "Lun", time: "12:00", type: "libre" },
  { courtId: 3, day: "Lun", time: "13:30", type: "libre" },
  { courtId: 3, day: "Lun", time: "15:00", type: "matchmaking", players: [{ nombre: "Pablo", apellido: "Navarro" }, { nombre: "Raúl", apellido: "Castro" }, { nombre: "Andrés", apellido: "Molina" }, { nombre: "Héctor", apellido: "Domínguez" }] },
  { courtId: 3, day: "Lun", time: "16:30", type: "libre" },
  { courtId: 3, day: "Lun", time: "18:00", type: "reserva" },
  { courtId: 3, day: "Lun", time: "19:30", type: "matchmaking", players: [{ nombre: "Guillermo", apellido: "Santana" }, { nombre: "Paula", apellido: "Ramos" }, { nombre: "Silvia", apellido: "Marrero" }, { nombre: "Ángel", apellido: "Rivero" }] },
  { courtId: 3, day: "Lun", time: "21:00", type: "reserva" },

  { courtId: 4, day: "Lun", time: "09:00", type: "libre" },
  { courtId: 4, day: "Lun", time: "10:30", type: "libre" },
  { courtId: 4, day: "Lun", time: "12:00", type: "libre" },
  { courtId: 4, day: "Lun", time: "13:30", type: "reserva" },
  { courtId: 4, day: "Lun", time: "15:00", type: "libre" },
  { courtId: 4, day: "Lun", time: "16:30", type: "clase", coach: "Marta Díaz" },
  { courtId: 4, day: "Lun", time: "18:00", type: "matchmaking", players: [{ nombre: "Lucía", apellido: "Hernández" }, { nombre: "Carmen", apellido: "Pérez" }, { nombre: "Tomás", apellido: "Reyes" }, { nombre: "Patricia", apellido: "Suárez" }] },
  { courtId: 4, day: "Lun", time: "19:30", type: "reserva" },
  { courtId: 4, day: "Lun", time: "21:00", type: "matchmaking", players: [{ nombre: "Eva", apellido: "Brito" }, { nombre: "Sergio", apellido: "Morales" }, { nombre: "Raquel", apellido: "González" }, { nombre: "Víctor", apellido: "Herrera" }] },

  { courtId: 5, day: "Lun", time: "09:00", type: "libre" },
  { courtId: 5, day: "Lun", time: "10:30", type: "libre" },
  { courtId: 5, day: "Lun", time: "12:00", type: "libre" },
  { courtId: 5, day: "Lun", time: "13:30", type: "libre" },
  { courtId: 5, day: "Lun", time: "15:00", type: "libre" },
  { courtId: 5, day: "Lun", time: "16:30", type: "libre" },
  { courtId: 5, day: "Lun", time: "18:00", type: "reserva" },
  { courtId: 5, day: "Lun", time: "19:30", type: "libre" },
  { courtId: 5, day: "Lun", time: "21:00", type: "libre" },

  { courtId: 6, day: "Lun", time: "09:00", type: "mantenimiento" },
  { courtId: 6, day: "Lun", time: "10:30", type: "libre" },
  { courtId: 6, day: "Lun", time: "12:00", type: "libre" },
  { courtId: 6, day: "Lun", time: "13:30", type: "libre" },
  { courtId: 6, day: "Lun", time: "15:00", type: "libre" },
  { courtId: 6, day: "Lun", time: "16:30", type: "libre" },
  { courtId: 6, day: "Lun", time: "18:00", type: "matchmaking", players: [{ nombre: "Natalia", apellido: "Báez" }, { nombre: "Jaime", apellido: "Hernández" }, { nombre: "Rocío", apellido: "Martín" }, { nombre: "Mateo", apellido: "Torres" }] },
  { courtId: 6, day: "Lun", time: "19:30", type: "reserva" },
  { courtId: 6, day: "Lun", time: "21:00", type: "libre" },
];

// Helper to get slots for a specific day and court
export function getSlot(day: string, courtId: number, time: string): ScheduleSlot | undefined {
  return schedule.find(s => s.day === day && s.courtId === courtId && s.time === time);
}

// Generate remaining days programmatically for the calendar view
export function getFullWeekSchedule(): ScheduleSlot[] {
  const fullSchedule = [...schedule];
  const existingKeys = new Set(schedule.map(s => `${s.day}-${s.courtId}-${s.time}`));

  for (const day of DAYS) {
    for (let courtId = 1; courtId <= 6; courtId++) {
      for (const time of TIMES) {
        const key = `${day}-${courtId}-${time}`;
        if (!existingKeys.has(key)) {
          const hour = parseInt(time.split(":")[0]);
          let type: ScheduleSlot["type"] = "libre";

          // Simple pattern for other days
          if (hour >= 18) {
            const dayIdx = DAYS.indexOf(day);
            const courtIdx = courtId - 1;
            const timeIdx = TIMES.indexOf(time);
            const seed = (dayIdx * 54 + courtIdx * 9 + timeIdx) % 10;
            if (seed < 4) type = "matchmaking";
            else if (seed < 6) type = "reserva";
            else if (seed < 7) type = "clase";
            else type = "libre";
          } else if (hour >= 15) {
            const seed = (DAYS.indexOf(day) * 6 + courtId + parseInt(time)) % 10;
            if (seed < 3) type = "reserva";
            else if (seed < 4) type = "matchmaking";
            else type = "libre";
          } else {
            const seed = (DAYS.indexOf(day) + courtId + parseInt(time)) % 10;
            if (seed < 2) type = "reserva";
            else if (seed === 2 && (day === "Mar" || day === "Jue" || day === "Sáb")) type = "clase";
            else type = "libre";
          }

          fullSchedule.push({
            courtId,
            day,
            time,
            type,
            coach: type === "clase" ? (courtId <= 2 ? "Carlos Martín" : courtId <= 4 ? "Marta Díaz" : "David Torres") : undefined,
          });
        }
      }
    }
  }

  return fullSchedule;
}

export { DAYS, TIMES };
