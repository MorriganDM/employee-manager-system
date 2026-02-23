import { Component, OnInit } from '@angular/core';
import { Employee } from '../../Models/employee';
import { EmployeeService } from '../employee.service';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'employee-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-table.html',
  styleUrls: ['./employee-table.css'],
})
export class EmployeeTable {


  employees: Employee[] = [];

  constructor(private employeeService: EmployeeService, private cdr: ChangeDetectorRef, private router: Router) {}

  ngOnInit(){
    this.employeeService.getEmployees().subscribe((data: Employee[]) => {
      this.employees = data;
      console.log(data);
      this.cdr.detectChanges();
    });
  }

  deleteEmployee(id: number) : void{
    this.employeeService.deleteEmployee(id)
    .subscribe({
      next: (response) =>{
        this.employees = this.employees.filter(e => e.id !== id);
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        console.error('Error deleting employee', err);
      }
    });
  }

  editEmployee(id: number) : void {
    this.router.navigate(['/edit', id])
  }
}
