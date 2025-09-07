import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  email = '';
  password = '';
  fullName = '';
  error = '';
  success = '';

  constructor(private http: HttpClient) {}

  register() {
    this.http.post<any>('http://localhost:8000/register', {
      email: this.email,
      password: this.password,
      full_name: this.fullName
    }).subscribe({
      next: () => {
        this.success = 'Registration successful! Please login.';
        this.error = '';
      },
      error: (err) => {
        this.error = err.error.detail || 'Registration failed';
        this.success = '';
      }
    });
  }
}