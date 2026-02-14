import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserFormComponent } from './user-form/user-form.component';
import { AngularFireModule } from '@angular/fire/compat'
import { environment } from 'src/enviroment/enviroment';
import { LoginFormComponent } from './login-form/login-form.component';
import { RegisterComponent } from './register/register.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { NavbarComponent } from './navbar/navbar.component';
import { AllProComponent } from './all-pro/all-pro.component';
import { AllUsersComponent } from './all-users/all-users.component';
@NgModule({
  declarations: [
    AppComponent,
    UserFormComponent,
    LoginFormComponent,
    RegisterComponent,
    DashboardComponent,
    NavbarComponent,
    AllProComponent,
    AllUsersComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    AngularFireModule.initializeApp(environment.firebase)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
