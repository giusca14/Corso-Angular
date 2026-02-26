import { NgModule } from '@angular/core';
import {RouterModule, Routes } from '@angular/router';
import { Home } from './componenti/home/home';
import { Contatti } from './componenti/contatti/contatti';
import { Contatto } from './componenti/contatto/contatto';
import { Notfound } from './componenti/notfound/notfound';
import { authChildGuard, authGuard } from './auth/auth-guard';
import { Signup } from './componenti/signup/signup';
import { Signin } from './componenti/signin/signin';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'signup', component: Signup},
    {path: 'signin', component: Signin},
    {path: 'contatti', component: Contatti, canActivate: [authGuard], canActivateChild: [authChildGuard],
        children: [{path: ':id', component: Contatto}],
    },
    {path: '404', component: Notfound},
    {path: '**', redirectTo: '/404'}
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule {}