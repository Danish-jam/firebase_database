import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.css']
})
export class LoginFormComponent {
  email: string = ''
  password: string = ''

  constructor(private auth: AuthService) {

  }

  userlogin() {
    if (this.email == '') {
      alert('Please Enter Email')
      return;
    }
    if (this.password == '') {
      alert('Please Enter Password')
      return;
    }


    this.auth.login(this.email, this.password);
    this.email = ''
    this.password = ''

  }

}
