import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-davidstory',
  imports: [RouterModule],
  templateUrl: './davidstory.html',
  styleUrl: './davidstory.css',
})
export class Davidstory {
scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}
}
