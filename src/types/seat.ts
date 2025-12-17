export interface CinemaHall {
  rows: number;
  columns: number;
  seats: Seat[];
}

export interface Seat {
  x: number;
  y: number;
}

export type SeatStatus = "available" | "selected" | "occupied";
