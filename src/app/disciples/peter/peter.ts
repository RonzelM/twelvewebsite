import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-peter',
  standalone: true,
  templateUrl: './peter.html',
  styleUrls: ['./peter.css'],
  imports: [CommonModule, RouterModule]
})
export class Peter {

  lightboxVisible = false;
  selectedImage = '';

  openLightbox(image: string) {
    this.selectedImage = image;  // make sure path is correct, e.g., '/Peter.jpg' or 'assets/Peter.jpg'
    this.lightboxVisible = true;
  }

  closeLightbox() {
    this.lightboxVisible = false;
  }

}