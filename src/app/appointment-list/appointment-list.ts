import { Component } from '@angular/core';
import {Appointment} from '../models/appointment';
import {FormsModule} from '@angular/forms';
import { DatePipe, NgForOf } from '@angular/common';
import {onInit} from '@angular/core';

@Component({
  selector: 'app-appointment-list',
  imports: [FormsModule, NgForOf, DatePipe],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css',
})
export class AppointmentList implements onInit {
 
  newAppointmentTitle: string = '';
  newAppointmentDate: Date = new Date();
  appointment :string = "Take your appointment on time";
  appointments: Appointment[] = []
   ngOnInit() :void  {
    let storedAppointments = localStorage.getItem('appointments');
    if (storedAppointments) {
      this.appointments = JSON.parse(storedAppointments);
    }
  }

  addAppointment() {
    if(this.newAppointmentTitle.trim().length && this.newAppointmentDate) {
      const newAppointment: Appointment = {
        id: this.appointments.length + 1,
        name: this.newAppointmentTitle,
        date: this.newAppointmentDate,
        time: this.newAppointmentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      this.appointments.push(newAppointment);
      this.newAppointmentTitle = '';
      this.newAppointmentDate = new Date();
    }
  }

  deleteAppointment(index: number) {
    this.appointments.splice(index, 1);
  }
}
