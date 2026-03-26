import { Room } from './room';

export interface Reservation {
  id: number;
  userName: string;
  startTime: string;
  endTime: string;
  room: Room;
}