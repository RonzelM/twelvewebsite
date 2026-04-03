import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-andrew',
  templateUrl: './andrew.html',
  styleUrl: './andrew.css',
  imports: [CommonModule, RouterModule]
})
export class Andrew {
  
  lightboxVisible = false;
  selectedImage = '';

  openLightbox(image: string) {
    this.selectedImage = image; 
    this.lightboxVisible = true;
  }

  closeLightbox() {
    this.lightboxVisible = false;
  }

}
