import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { FacultySignupComponent } from './faculty-signup/faculty-signup.component';
import { AdminComponent } from './admin/admin.component';

export const routes: Routes = [
     { path: "", redirectTo: "login", pathMatch: "full" },
    { path : "login" , component : LoginComponent},
    { path : "signup" , component : FacultySignupComponent},
    { path : "admin" , component : AdminComponent}
];
