import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject, tap } from 'rxjs';
import { Observable } from 'rxjs';
import { Auth } from '../auth/auth';

@Injectable({
  providedIn: 'root',
})
export class Firebase {

  private baseUrl = 'https://corso-angular-23fae-default-rtdb.europe-west1.firebasedatabase.app'

  constructor(private http: HttpClient, private authService: Auth) {}

  refresh$ = new Subject<void>

  get refreshTrigger$(){
    return this.refresh$.asObservable()
  }

  insertPersona(persona: any){
    return this.http.post(`${this.baseUrl}/persone.json`, persona)
  }

  getPersone(): Observable<{[key: string]: any}>{   //abbiamo aggiunto Observable per vedere l'aggiornamento in tempo reale anche sulla lista dei contatti
    return this.http.get<{[key: string]: any}>(`${this.baseUrl}/persone.json?auth=${this.authService.user!.token}`)  //tipizzato getPersone così che può riconoscere che data[key] è valido;  Gli passiamo il token così da poter vedere i dati, altrimienti non capisce se siamo loggati
  }

  getPersona(id: string){
    return this.http.get(`${this.baseUrl}/persone/${id}.json`)
  }

  deletePersona(id: string){
    return this.http.delete(`${this.baseUrl}/persone/${id}.json`)
  }

  patchPersona(id: string, body: {}){
    return this.http.patch(`${this.baseUrl}/persone/${id}.json`, body).pipe(tap(() => this.refresh$.next()))
  }
}
