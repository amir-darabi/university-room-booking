import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Room } from './models/room';
import { Reservation } from './models/reservation';

import { RoomService } from './services/room.service';
import { ReservationService } from './services/reservation.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  rooms: Room[] = [];
  reservations: Reservation[] = [];

  userName: string = '';
  startTime: string = '';
  endTime: string = '';
  selectedRoomId: number | null = null;

  constructor(private roomService: RoomService,private reservationService: ReservationService) {}

  ngOnInit(): void {
    this.loadRooms();
    this.loadReservations();
  }

  loadRooms(): void {
    this.roomService.getRooms().subscribe((data) => {
      this.rooms = data;
    });
  }

  loadReservations(): void {
    this.reservationService.getReservations().subscribe((data) => {
      this.reservations = data;
    });
  }

  createReservation(): void {
    if (!this.userName || !this.startTime || !this.endTime || !this.selectedRoomId) {
      alert('Please fill in all fields.');
      return;
    }

    const reservationPayload = {
      userName: this.userName,
      startTime: this.startTime,
      endTime: this.endTime,
      room: {id: this.selectedRoomId}
    };

    this.reservationService.createReservation(reservationPayload).subscribe(() => {
      this.loadReservations(); // Refresh the list of reservations after creating a new one
      
      // Clear form fields
      this.userName = '';
      this.startTime = '';
      this.endTime = '';
      this.selectedRoomId = null;
    });
  }

  deleteReservation(id: number): void {
    this.reservationService.deleteReservation(id).subscribe(() => {
      this.loadReservations();
    });
  }
}
