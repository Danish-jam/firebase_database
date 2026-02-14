import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth'
import { AngularFirestore } from '@angular/fire/compat/firestore'
import { Router } from '@angular/router';
import { AngularFireStorage } from '@angular/fire/compat/storage'
import { FileMetaData } from '../model/file-meta-data';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private fireauth: AngularFireAuth, private router: Router, private afs: AngularFirestore) { }


  login(email: string, password: string) {
    this.fireauth.signInWithEmailAndPassword(email, password).then(() => {
      localStorage.setItem('token', 'true')
      this.router.navigate(['dashboard'])
    }, err => {
      alert(err.massage)
      this.router.navigate(['/login'])
    }
    )
  }


  register(email: string, password: string) {
    this.fireauth.createUserWithEmailAndPassword(email, password).then(() => {
      alert('Register SuccessFull')
      this.router.navigate(['/login'])
    }, err => {
      alert(err.massage)
      this.router.navigate(['/register'])
    }
    )
  }


  signout() {
    this.fireauth.signOut().then(() => {
      localStorage.removeItem('token')
      this.router.navigate(['/login'])
    }, err => {
      alert(err.massage)
    }
    )
  }

  addUser(user: any) {
    user.id = this.afs.createId();
    return this.afs.collection('/User').add(user)
  }


  deleteUser(user: any) {
    return this.afs.doc('/User/' + user.id).delete();
  }

 

  getAllUser() {
    return this.afs.collection('/User').snapshotChanges();
  }


  saveMetaDataOfFile(fileObj: FileMetaData) {

    const fileMeat = {
      id : '',
      name: fileObj.name,
      url: fileObj.url,
      size: fileObj.size,

    }

    fileMeat.id = this.afs.createId();

    this.afs.collection('/User').add(fileMeat)

  }





}
