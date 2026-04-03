import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ElementRef, ViewChild } from '@angular/core';
import { Nav } from "../nav/nav";


@Component({
  selector: 'app-developer',
  imports: [RouterModule, Nav],
  templateUrl: './developer.html',
  styleUrl: './developer.css',
})
export class Developer {


  @ViewChild('card') card!: ElementRef;

  onMouseMove(event: MouseEvent) {
    const cardEl = this.card.nativeElement;

    const rect = cardEl.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;

    cardEl.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  resetTilt() {
    const cardEl = this.card.nativeElement;
    cardEl.style.transform = `rotateX(0deg) rotateY(0deg)`;
  }


}
