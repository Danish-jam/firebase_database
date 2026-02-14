import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  email: string = ''
  password: string = ''

  constructor(private auth: AuthService) {

  }

  userRegister() {
    if (this.email == '') {
      alert('Please Enter Email')
      return;
    }
    if (this.password == '') {
      alert('Please Enter Password')
      return;
    }


    this.auth.register(this.email, this.password);
    this.email = ''
    this.password = ''

  }

}
