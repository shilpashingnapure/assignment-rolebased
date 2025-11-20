import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiserviewService {
  baseURL = "http://localhost:4000"
  constructor(private http: HttpClient) { }

  login(data : any){
    return this.http.post(`${this.baseURL}/login` ,  data);
  }

  // insert data for faculty role
  signUpFaculty(data : any ){
    console.log("data" , data);
    return this.http.post(`${this.baseURL}/faculty-signup` , data);
  }


}
