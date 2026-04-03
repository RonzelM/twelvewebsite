import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterModule], // ✅ add CommonModule
  templateUrl: './landing-page.html',
  styleUrls: ['./landing-page.css'],
})
export class LandingPage {
  userName: string = '';

  constructor(private router: Router) {
    // 🔹 Get logged-in user from localStorage
    const user = localStorage.getItem('user');
    if (user) {
      this.userName = JSON.parse(user).name;
    } else {
      // If no user, redirect to login
      this.router.navigate(['/login']);
    }
  }
}