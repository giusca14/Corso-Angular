import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { user } from '../modelli/user.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  apiKey = 'AIzaSyCr7GuEJoApZLUjFRC9eARbKclURVSkibY'
  signUpUrl = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${this.apiKey}`
  signInUrl = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${this.apiKey}`
  isLoggedIn = true;
  isAdmin = true;
  user: user | null = null;

  constructor(private http: HttpClient, private router: Router) {}

  isAuthenticated(){
    return this.isLoggedIn
  }

  isRoleAdmin() {
    return this.isAdmin
  }

  createUser(email: string, id: string, token: string, expirationDate: Date){
    this.user = new user(email, id, token, expirationDate)
    this.isLoggedIn = true
  }

  signUp(email: string, password: string){
    return this.http.post(this.signUpUrl, {email: email, password: password, returnSecureToken: true})
  }

  signIn(email: string, password: string){
   return this.http.post(this.signInUrl, {email: email, password: password, returnSecureToken: true}) 
  }

  logout(){
    this.isLoggedIn = false
    this.user = null
    localStorage.removeItem('user')
    this.router.navigate(['/signin'])
  }

}
