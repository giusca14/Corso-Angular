import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, NgForm, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { interval } from 'rxjs';
import { Firebase } from '../../servizi/firebase';
import { Auth } from '../../auth/auth';

@Component({
  selector: 'app-home',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule, ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit{
  sottoscrizione: any
  homeform!: FormGroup;

  constructor(private firebase: Firebase, private authService: Auth) {}

  ngOnInit(): void {
      /*this.sottoscrizione = interval(1000).subscribe(numero => {
        console.log(numero)
      })*/
    this.homeform = new FormGroup({
      nome: new FormControl(null, Validators.required),
      cognome: new FormControl(null, Validators.required),
      email: new FormControl(null,[Validators.required, Validators.email]),
      colore: new FormControl()
    });
  }

  /*ngOnDestroy(): void {
      this.sottoscrizione.unsubscribe()
  }*/

  onSubmit(){
    console.log(this.homeform)

    const persona = {
      nome: this.homeform.value.nome, 
      cognome: this.homeform.value.cognome,
      email: this.homeform.value.email,
      colore: this.homeform.value.colore,
      isOnline: Boolean(Math.random() > 0.5), //per simulare online/offline
      avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
      descrizione: 'Nuovo contatto aggiunnto'
    }

    this.firebase.insertPersona(persona).subscribe(data => {
      console.log(data);
      this.homeform.reset();  //resetto il form solo dopo che Firebase ha salvato
    })
  }

  onLogout(){
    this.authService.logout()
  }
}


/* 
Cose che si possono aggiungere:
gestione token errato: password errata, email errata
routing: se non siamo connessi sarebbe utile che ci rimandi da un'altra parte
*/
