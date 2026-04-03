import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Nav } from "../nav/nav";

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule, CommonModule, Nav],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {

  isLogin: boolean = true;

  name: string = '';
  email: string = '';
  password: string = '';

  errorMessage: string = '';

  constructor(private router: Router) {}

  // 🔄 SWITCH MODE (Login / Signup)
  switchMode(mode: boolean) {
    this.isLogin = mode;
    this.errorMessage = '';
  }

  // ✅ SIGN UP
  onSignUp() {
    // ✅ Validate fields
    if (!this.name || !this.email || !this.password) {
      this.errorMessage = 'Please fill in all fields.';
      return;
    }

    let users = JSON.parse(localStorage.getItem('users') || '[]');

    const existingUser = users.find((u: any) => u.email === this.email);
    if (existingUser) {
      this.errorMessage = 'Email already exists!';
      return;
    }

    const newUser = { name: this.name, email: this.email, password: this.password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    alert('Signup successful! Please login.');

    this.isLogin = true;
    this.name = '';
    this.email = '';
    this.password = '';
    this.errorMessage = '';
  }

  // ✅ LOGIN
  onLogin() {
    // ✅ Validate fields
    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter email and password.';
      return;
    }

    let users = JSON.parse(localStorage.getItem('users') || '[]');

    const userByEmail = users.find((u: any) => u.email === this.email);

    if (!userByEmail) {
      this.errorMessage = 'Account does not exist. Please sign up.';
      return;
    }

    if (userByEmail.password !== this.password) {
      this.errorMessage = 'Incorrect password. Try again.';
      return;
    }

    // ✅ Login successful
    localStorage.setItem('user', JSON.stringify(userByEmail));

    // redirect to landing page
    this.router.navigate(['/landing-page']);

    // clear form and errors
    this.name = '';
    this.email = '';
    this.password = '';
    this.errorMessage = '';
  }
}