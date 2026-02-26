import { Component } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Auth } from '../../auth/auth';
import { user } from '../../modelli/user.model';

@Component({
  selector: 'app-signin',
  imports: [FormsModule, MatFormFieldModule, MatButtonModule, MatInputModule ],
  templateUrl: './signin.html',
  styleUrl: './signin.css',
})
export class Signin {

  constructor(private authService: Auth) {}

  ngOnInit(){
    
  }

  onSubmit(form: NgForm){
    const email = form.value.email
    const password = form.value.password
    this.authService.signIn(email, password).subscribe((data: any) => {
      console.log(data)
      const expirationDate = new Date(new Date().getTime() + data.expiresIn * 1000 )  // convertiamo in Date
      this.authService.createUser(data.email, data.localId, data.idToken, expirationDate)  // i dati li prendiamo dalla console_log -> console.log(data), quando facciamo l'accesso con signIn
      localStorage.setItem('user', JSON.stringify(this.authService.user))
    })
    form.reset()
  }
}
