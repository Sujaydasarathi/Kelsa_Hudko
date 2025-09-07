import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';

  constructor(private http: HttpClient) {}

  login() {
    this.http.post<any>('http://localhost:8000/login', {
      email: this.email,
      password: this.password
    }).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.access_token);
        this.error = '';
        // TODO: Navigate to dashboard or home
      },
      error: (err) => {
        this.error = err.error.detail || 'Login failed';
      }
    });
  }
}