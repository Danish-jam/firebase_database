import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { AngularFirestore } from '@angular/fire/compat/firestore';


@Component({
  selector: 'app-all-users',
  templateUrl: './all-users.component.html',
  styleUrls: ['./all-users.component.css']
})
export class AllUsersComponent implements OnInit {

  userForm!: FormGroup;
  users: any[] = [];
  editIndex: string | null = null;
  fileName: string = '';
  selectedImage: string | ArrayBuffer | null = null;
  btnText: string = 'Add User'
  constructor(private fb: FormBuilder, private authSer: AuthService, private firestore: AngularFirestore) { }

  ngOnInit(): void {


    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
    });

    this.authSer.getAllUser().subscribe(res => {
      this.users = res.map((e: any) => {
        const data = e.payload.doc.data();
        data.id = e.payload.doc.id
        return data
      })
    })

  }

  addUser() {
    if (this.editIndex) {
      this.firestore.collection('/User')
        .doc(this.editIndex)
        .update(this.userForm.value)
        .then(() => {
          console.log("User Updated Successfully");
          this.editIndex = null;
          this.btnText = 'Add User'
          this.userForm.reset();
        });

    } else {
      this.authSer.addUser(this.userForm.value)
      this.userForm.reset()
    }
  }

  editUser(user: any) {
    this.userForm.patchValue({
      name: user.name,
      email: user.email,
      phone: user.phone
    });
    this.btnText = 'Update User'
    this.editIndex = user.id;
  }

  deleteUser(user: any) {
    if (window.confirm('Are You sure to delete this User')) {
      this.authSer.deleteUser(user)
    }

  }

  onFileSelected() {

  }

  removeImage() {

  }

}
