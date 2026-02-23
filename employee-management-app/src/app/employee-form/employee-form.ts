import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employee } from '../../Models/employee';
import { EmployeeService } from '../employee.service';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm implements OnInit {
  employee: Employee = {
    id: 0,
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    position: ''
  }

  isEditing: boolean = false;

  errorMessage: string = "";

  constructor(
    private employeeService: EmployeeService, 
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef){}

    ngOnInit(): void {
      this.route.paramMap.subscribe((result) => {
        
        const id = result.get('id');

        if(id){
          //editing employee
          this.isEditing = true;
          
          this.employeeService.getEmployeeById(Number(id)).subscribe({
            next: (result) => {
              this.employee = result; 
              this.cdr.detectChanges();
            },
            error: (err) => {this.errorMessage = `Error ocurred (${err.status})`;
            this.cdr.detectChanges();
          }
          })
        }
      });
    }

  onSubmit() : void {

    if(this.isEditing){
      this.employeeService.editEmployee(this.employee)
      .subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (err) =>{
          console.error(err);
          this.errorMessage = `Error ocurred during editing: ${err.status}`;
        }
      });
    } else {
      this.employeeService.createEmployee(this.employee)
      .subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (err) =>{
          console.error(err);
          this.errorMessage = `Error ocurred during creation: ${err.status}`;
        }
      });
    }


  }

}
