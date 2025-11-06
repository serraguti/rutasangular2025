import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';

@Component({
  selector: 'app-tabla.multiplicar.component',
  standalone: false,
  templateUrl: './tabla.multiplicar.component.html',
  styleUrl: './tabla.multiplicar.component.css',
})
export class TablaMultiplicarComponent implements OnInit {
  public numero: number;
  public numerosTabla: Array<number>;
  constructor(private _activeRoute: ActivatedRoute){
    this.numero = 0;
    this.numerosTabla = new Array<number>();
  }

  
  ngOnInit(): void {
      this._activeRoute.params.subscribe((params: Params) => {
        this.numero = parseInt(params["numero"]);
        this.generarTabla();
      })
  }

  generarTabla(): void {
    let aux = new Array<number>();
    for (var i = 1; i <= 10; i++){
      let operacion = this.numero * i;
      aux.push(operacion);
    }
    this.numerosTabla = aux;
  }
}
