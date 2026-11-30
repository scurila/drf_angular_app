import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';
import { first } from 'rxjs/operators';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginForm!:FormGroup

  constructor(private authService: Auth, private router: Router){}

  ngOnInit():void{
    this.loginForm = new FormGroup({
      username: new FormControl(''),
      password: new FormControl('')
    })
  }

  get f(){
    return this.loginForm.controls;
  }

  onSubmit(){
    this.authService.login(this.f['username'].value, this.f['password'].value).pipe(first()).subscribe(
      data => {
        console.log('Login successful:', data);
        this.router.navigate(['/']);
        this.authService.checkLoginStatus()
      }
    );
  }
}
