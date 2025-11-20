import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiserviewService } from '../apiserview.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  login : FormGroup;

  constructor(private fb : FormBuilder , private apiService : ApiserviewService , private router : Router){
    this.login = this.fb.group({
      email : ["" , Validators.required],
      password : ["" , Validators.required]
    });
  }

  submitForm(){
    // valid form or not
    if(this.login.invalid){
      alert("Please fill all fields");
      return
    }

    this.apiService.login(this.login.value).subscribe({
      next : (res : any) => {
         alert("successfully loged in");
         localStorage.setItem("token" , res.token)
         localStorage.setItem("user" , JSON.stringify(res.userInfo));
         console.log("res" , res);

        //  after login navigate to role based routes
        if (res.userInfo.roleType == 'a'){
          this.router.navigate(["/admin"]);
        }
      }, 
      error : (err) => {
        console.log(err);
      }
    })
  }
}
