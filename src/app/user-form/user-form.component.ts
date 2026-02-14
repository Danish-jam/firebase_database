import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent implements OnInit {
  [x: string]: any;

  userForm: FormGroup;

  constructor() {

    this.userForm = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(20), Validators.pattern('^[a-zA-Z]+$')]),
      email: new FormControl('', [Validators.required, Validators.email, this.noOnlySpacesValidator]),
      password: new FormControl('', [Validators.required, Validators.minLength(6), this.noOnlySpacesValidator]),
      confirmPassword: new FormControl('', [Validators.required, this.noOnlySpacesValidator]),
      gender: new FormControl(''),
      message: new FormControl('')
    }, { validators: this.passwordMatchValidator })
  }

  ngOnInit(): void {


  }


  onSubmit() {
    if (this.userForm.valid) {
      console.log('Form Submitted', this.userForm.value);
      alert('Form Submitted Successfully!');
    } else {
      this.userForm.markAllAsTouched();
    }
  }


  passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirmPassword = group.get('confirmPassword')?.value;
    if (password !== confirmPassword ) {
      return { passwordsMismatch: true };
    }
    return null;
  }

  noOnlySpacesValidator(control: AbstractControl): ValidationErrors | null {
    if (control.value && control.value.trim() === '') {
      return { onlySpaces: true };
    }
    return null;
  }



  get name() {
    return this.userForm.get('name');
  }
  get email() { return this.userForm.get('email'); }
  get password() { return this.userForm.get('password'); }
  get confirmPassword() { return this.userForm.get('confirmPassword'); }
  get massage() { return this.userForm.get('massage'); }

}
