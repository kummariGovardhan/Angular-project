import { Component } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  constructor(private fb:Router){}
  user:any
ngOnInit(){
  if(localStorage.getItem("userloggedin"))
  {
    this.user=localStorage.getItem("userloggedin")

  }
  else{
    this.fb.navigateByUrl("/")
  }
}
logoutuser(){
  localStorage.removeItem("userloggedin");
  this.fb.navigateByUrl("/")
 Swal.fire({
  title: "sucessfully logout!",
  text: "You clicked the button!",
  icon: "success"
});
}
}
