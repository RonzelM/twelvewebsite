import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterModule,
CommonModule],
  templateUrl: './nav.html',
  styleUrls: ['./nav.css'],
})
export class Nav {

  menuOpen = false;

  // 🔹 Track login state
  isLoggedIn: boolean = false;

  constructor(private router: Router) {
    // Check localStorage on component load
    this.isLoggedIn = !!localStorage.getItem('user');
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // 🔹 Logout function
  logout() {
    localStorage.removeItem('user'); // clear session
    this.isLoggedIn = false;         // update navbar state
    this.router.navigate(['/login']); // redirect to login
  }
}