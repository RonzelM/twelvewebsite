import { Component, AfterViewInit } from '@angular/core';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { Nav } from "../nav/nav";
import { Header } from "../header/header";




@Component({
  selector: 'app-home',
  imports: [RouterModule, Nav, Header,],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements AfterViewInit {

  constructor(private route: ActivatedRoute) {}

  // ✅ this listens for #disciples
  ngAfterViewInit() {
    this.route.fragment.subscribe(fragment => {
      if (fragment) {
        setTimeout(() => {
          const element = document.getElementById(fragment);
          element?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    });
  }


  // ✅ optional: for clicking cards
  scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  
}