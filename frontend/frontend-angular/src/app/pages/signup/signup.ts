import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {

  registrationForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: Auth,
    private router: Router
  ) {}

  ngOnInit() {
    this.registrationForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(4)]],
      email: ['', [Validators.required,  Validators.email]],
      password: ['', [Validators.required, Validators.minLength(4)]],
      confirmPassword: ['', Validators.required]

    })
  }

  onSubmit() {
      if (this.registrationForm.valid) {
        const formData = this.registrationForm.value;

        this.authService.regsiterUser(formData).subscribe({
          next: (response) => {
            console.log('Registration successful', response)
            this.router.navigate(['/login'])
          },
          error: (error) => {
            console.log('Registration failed', error)
          }
        })
      }
  }

}
