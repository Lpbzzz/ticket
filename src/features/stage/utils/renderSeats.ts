import { Group } from "leafer-ui";
import "@leafer-in/state";
import { SEAT_GAP, SEAT_HEIGHT, SEAT_WIDTH } from "@/constants/seat";
import SeatItem from "@/components/seat/SeatItem";
import type { SeatStatus } from "@/types/seat";

const seatMap = new Map();

const renderSeats = (world: Group) => {
  const seatLayer = new Group({
    x: 50,
  });
  const mock: Array<{ x: number; y: number; id: string; status: SeatStatus }> =
    [
      { x: 0, y: 0, id: "0", status: "available" },
      { x: 1, y: 1, id: "1", status: "occupied" },
      { x: 1, y: 2, id: "2", status: "selected" },
      { x: 2, y: 1, id: "3", status: "available" },
      { x: 2, y: 2, id: "4", status: "occupied" },
      { x: 3, y: 1, id: "5", status: "selected" },
      { x: 3, y: 2, id: "6", status: "available" },
      { x: 4, y: 2, id: "7", status: "occupied" },
      { x: 4, y: 3, id: "8", status: "selected" },
    ];

  mock.forEach((seat) => {
    const seatElement = new SeatItem({
      x: seat.x * (SEAT_WIDTH + SEAT_GAP),
      y: seat.y * (SEAT_HEIGHT + SEAT_GAP),
      id: seat.id,
      status: seat.status,
    });
    seatMap.set(seat.id, seatElement);
    seatLayer.add(seatElement);
  });

  world.add(seatLayer);
};

export default renderSeats;
