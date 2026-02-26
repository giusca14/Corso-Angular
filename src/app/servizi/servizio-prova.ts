import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ServizioProva {

  persone = [
    {
      nome: "luca", 
      cognome: "rossi", 
      isOnline: true, 
      color: "blue",
      avatar: 'https://i.pravatar.cc/150?img=7',
      descrizione: 'Appassionato di tecnologia e fotografia.'
    },
    {
      nome: "marco", 
      cognome: "verdi", 
      isOnline: false, 
      color: "red",
      avatar: 'https://i.pravatar.cc/150?img=8',
      descrizione: 'Ama lo sport e i viaggi.'
    },
    {
      nome: "anna", 
      cognome: "neri", 
      isOnline: false, 
      color: "yellow",
      avatar: 'https://i.pravatar.cc/150?img=9',
      descrizione: 'Designer con passione per l’arte.'
    },
    {
      nome: "pannocchia", 
      cognome: "babbo", 
      isOnline: true, 
      color: "green",
      avatar: 'https://i.pravatar.cc/150?img=10',
      descrizione: 'Paasione per il cibo e per le bevande.'
    },
  ]

  constructor () {}

  getPersone(){
    return this.persone
  }

  getPersona(index: number){
    return this.persone[index]
  }

}