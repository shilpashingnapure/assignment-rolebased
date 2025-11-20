import { Component } from '@angular/core';
import { ApiserviewService } from '../apiserview.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  imports: [CommonModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent {
  currentView = 'faculty'; // default view

  facultyList: any[] = [];
  studentList: any[] = [];

  constructor(private api: ApiserviewService, private router: Router) {}

  ngOnInit(): void {
    this.loadFaculty();
    this.loadStudents();
  }

  // Load Faculty Data
  loadFaculty() {
    // this.api.getAllFaculties().subscribe(res => {
    //   this.facultyList = res;
    // });
  }

  // Load Students Data
  loadStudents() {
    // this.api.getAllStudents().subscribe(res => {
    //   this.studentList = res;
    // });
  }

  // Navigation helpers
  addFaculty() {
    this.router.navigate(['/admin/add-faculty']);
  }

  editFaculty(id: number) {
    this.router.navigate(['/admin/edit-faculty', id]);
  }

  deleteFaculty(id: number) {
    if (confirm('Are you sure you want to delete this faculty?')) {
      // this.api.deleteFaculty(id).subscribe(() => this.loadFaculty());
    }
  }

  addStudent() {
    this.router.navigate(['/admin/add-student']);
  }

  editStudent(id: number) {
    this.router.navigate(['/admin/edit-student', id]);
  }

  deleteStudent(id: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      // this.api.deleteStudent(id).subscribe(() => this.loadStudents());
    }
  }
}
