import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Nav } from "../nav/nav";

@Component({
  selector: 'app-videorecom',
  imports: [RouterModule, Nav],
  templateUrl: './videorecom.html',
  styleUrl: './videorecom.css',
})
export class Videorecom {


  // ✅ ADD THIS HERE
  goToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
  
scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
}
