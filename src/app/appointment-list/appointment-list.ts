import { Component } from '@angular/core';
import {Appointment} from '../models/appointment';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-appointment-list',
  imports: [FormsModule],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css',
})
export class AppointmentList {
  newAppointmentTitle: string = '';
  newAppointmentDate: string = ''
  appointment :string = "Take your appointment on time";
  appointments: Appointment[] = [
    { id: 1, name: 'John Doe', date: new Date('2024-06-01'), time: '10:00 AM' },
    { id: 2, name: 'Jane Smith', date: new Date('2024-06-02'), time: '2:00 PM' },
    { id: 3, name: 'Alice Johnson', date: new Date('2024-06-03'), time: '11:30 AM' },
  ];
}
