import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiserviewService } from '../apiserview.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-faculty-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './faculty-signup.component.html',
  styleUrl: './faculty-signup.component.scss'
})
export class FacultySignupComponent {
  signUpForm : FormGroup;

  constructor(private fb : FormBuilder , private apiService : ApiserviewService , private router : Router){
    this.signUpForm = this.fb.group({
      name : ["" , Validators.required],
      email : ["" , Validators.required],
      mobile : ["" , Validators.required],
      password : ["" , Validators.required],
      roleType : ["f"]
    })
  }

  submit(){
    if (this.signUpForm.invalid) {
      alert("Please fill all fields");
      return;
    }

    console.log(this.signUpForm.value);
    this.apiService.signUpFaculty(this.signUpForm.value).subscribe({
      next: (res: any) => {
        alert("Signup successful. Waiting for admin approval.");
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.log(err);
        alert("Something went wrong!");
      }
    });

  }
}
