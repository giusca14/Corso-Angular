import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Home } from "./componenti/home/home";
import { provideHttpClient } from '@angular/common/http';
import { Auth } from './auth/auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('corso-angular');

  constructor(private authService: Auth){

  }

  ngOnInit(): void{
    if(localStorage.getItem('user')){       //questo per dare persistenza al token
      const user = JSON.parse(localStorage.getItem('user')!)
      this.authService.createUser(user.email, user.id, user._token, user._expirationDate)
    }
  }
}
