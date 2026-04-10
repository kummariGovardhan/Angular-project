import { Component } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
   constructor(private bs:Router){}
username: any;
password: any;
reqpwd: any;

checklogin() {
  this.reqpwd = this.username.slice(0, 3) + "123";

  if (this.password == this.reqpwd) {
   Swal.fire({
  title: "Good job!",
  text: "You clicked the button!",
  icon: "success"
});

    localStorage.setItem("userloggedin", this.username);
    this.bs.navigateByUrl('/user/add')
  } else {
  Swal.fire({
  icon: "error",
  title: "Oops...",
  text: "Something went wrong!",
  footer: "<a href=\"#\">Why do I have this issue?</a>"
});
  }
}
}



