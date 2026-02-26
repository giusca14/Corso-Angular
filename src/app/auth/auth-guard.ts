import { CanActivateFn } from '@angular/router';
import { CanActivateChildFn } from '@angular/router';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from './auth';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const auth = inject(Auth);
  const isLogged = auth.isAuthenticated();

  if(!isLogged){
    router.navigate(['/login']);
    return false;
  }
  
  return true;
};

export const authChildGuard: CanActivateChildFn = (route, state) => {
  const router = inject(Router);
  const auth = inject(Auth);

  if (!auth.isRoleAdmin()) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};
