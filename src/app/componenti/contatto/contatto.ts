import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { ServizioProva } from '../../servizi/servizio-prova';
import { MatCardModule } from "@angular/material/card";
import { Firebase } from '../../servizi/firebase';
import { MatDialog } from '@angular/material/dialog';
import { Dialog } from '../dialog/dialog';
import { ChangeDetectorRef } from '@angular/core';  //aggiutno per evitare il problema di doppio click e aggiornamenti non in tempo reale
import { filter, map, switchMap, startWith, tap } from 'rxjs'; 
import { Observable } from 'rxjs';      //aggiunto al posto di ChangeDetector e usato con pipe, switchMap e async in html
import { take } from 'rxjs';


@Component({
  selector: 'app-contatto',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './contatto.html',
  styleUrl: './contatto.css',
})
export class Contatto implements OnInit {
  //id!: number  non ci serve più che ora con firebase prendiamo l'id firebase dalla route 
  persona: any

  constructor(private route: ActivatedRoute, private firebase: Firebase, private dialog:MatDialog, private cdr: ChangeDetectorRef) {}

  persona$!: Observable<any>

  ngOnInit(): void {
      /*this.route.paramMap.subscribe((params: ParamMap)=>{
        const id = params.get('id')!   //+ = parseInt
        console.log("ID roue:", id)
        
        this.firebase.getPersona(id).subscribe(data => {
          console.log("Dati ricevuti:", data)
          this.persona = {id, ...data}
          this.cdr.detectChanges()
        })
      })*/
    this.persona$ = this.route.paramMap.pipe(
      switchMap(params =>{
        const id = params.get('id')!;
        return this.firebase.refreshTrigger$.pipe(
          startWith(null),
          switchMap(() => this.firebase.getPersona(id).pipe(
            map(data => ({id, ...data}))
          ))
        )
      }),
    )
  }

  onDeletePersona(id: string){
    this.firebase.deletePersona(id).subscribe(() => window.location.href = '/contatti')
  }

  /*onPatchPersona(){
    //if (this.persona) return;
    const dialogRef = this.dialog.open(Dialog, { width: '400px', data: { ...this.persona }});

    dialogRef.afterClosed().subscribe(result => {
      if(result) {
        this.firebase.patchPersona(this.persona.id, result).subscribe(() => {
          this.firebase.getPersona(this.persona.id).subscribe(data =>{
            this.persona = {id: this.persona.id, ...data};
            this.cdr.detectChanges()
          })
        })
      }
    })
  }*/

  onPatchPersona(){
    this.persona$.pipe(take(1)).subscribe((persona => {
      const dialogRef = this.dialog.open(Dialog, {
        width: '400px',
        data: {...persona}
      })

      dialogRef.afterClosed().pipe(filter(result => !!result)).subscribe(result =>{
        this.firebase.patchPersona(persona.id, result).subscribe()
      })

    }))
  }


}
