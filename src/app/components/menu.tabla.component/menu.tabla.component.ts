import { Component } from '@angular/core';

@Component({
  selector: 'app-menu-tabla',
  standalone: false,
  templateUrl: './menu.tabla.component.html',
  styleUrl: './menu.tabla.component.css',
})
export class MenuTablaComponent {
  public numerosRandom: Array<number>;
  constructor() {
    this.numerosRandom = new Array<number>();
    for (var i = 1; i <= 6; i++){
      let random = Math.floor((Math.random() * 100)) + 1;
      this.numerosRandom.push(random);
    }
  }
}
