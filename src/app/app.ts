import { afterNextRender, Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import e from 'express';
import { Employee } from './model/Employee';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  employeeForm: FormGroup = new FormGroup({});
  employeeObj: Employee = new Employee();
  employeeList: Employee[] = [];

  constructor() {
    this.createForm();
    afterNextRender(() => {
      const localData = localStorage.getItem('employeeData');
      if (localData) {
        this.employeeList = JSON.parse(localData);
      }
    });
  }

  createForm() {
    this.employeeForm = new FormGroup({
      employeeId: new FormControl(this.employeeObj.employeeId),
      name: new FormControl(this.employeeObj.name),
      city: new FormControl(this.employeeObj.city),
      state: new FormControl(this.employeeObj.state),
      emailId: new FormControl(this.employeeObj.emailId),
      contactNumber: new FormControl(this.employeeObj.contactNumber),
      address: new FormControl(this.employeeObj.address),
      zipCode: new FormControl(this.employeeObj.zipCode)
    });
  }

  onSave() {
    const oldData = localStorage.getItem('employeeData');
    if (oldData) {
      const employeeData = JSON.parse(oldData);
      employeeData.push(this.employeeForm.value);
      localStorage.setItem('employeeData', JSON.stringify(employeeData));
    } else {
      const employeeData = [];
      employeeData.push(this.employeeForm.value);
      localStorage.setItem('employeeData', JSON.stringify(employeeData));
    }
    this.employeeForm.reset();
  }
}
