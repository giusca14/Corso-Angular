import { Component, OnInit } from '@angular/core';
import { ServizioProva } from '../../servizi/servizio-prova';
import { AppRoutingModule } from "../../app.routes";
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { Firebase } from '../../servizi/firebase';
import { ChangeDetectorRef } from '@angular/core';
import { Observable } from 'rxjs';
import { startWith, map, switchMap } from 'rxjs';
import { K } from '@angular/cdk/keycodes';

@Component({
  selector: 'app-contatti',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterOutlet, MatCardModule],
  templateUrl: './contatti.html',
  styleUrl: './contatti.css',
})
export class Contatti implements OnInit {
  persone$!: Observable<any[]>;

  constructor(private firebase: Firebase, private cdr: ChangeDetectorRef) {}

 /* ngOnInit(): void {
      //this.persone = this.servizioProva.getPersone()
      this.firebase.getPersone().subscribe((data: any) => {

        if (!data) { this.persone = []; return; }
        //this.persone=data  quando facciamo questa copia, firebase modifica il contenuto e ci da errore, quindi andiamo a mappare per togliere le cose che non ci servono 
        this.persone=Object.keys(data).map(key => {
          return { id: key, ...data[key]}
        })
        this.cdr.detectChanges()
        console.log(this.persone)
      })
  }*/

    ngOnInit(): void {
        this.persone$ = this.firebase.refreshTrigger$.pipe(
          startWith(null),
          switchMap(() => this.firebase.getPersone()),
          map(data => {
            if(!data) return []
            return Object.keys(data).map(key => ({id: key, ...data[key]}))
          })
        )
    }

}
