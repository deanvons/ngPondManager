import { CanActivateFn } from '@angular/router';
// dep
export const customGuardGuard: CanActivateFn = (route, state) => {
  
  
  // is user logged in?
  return true;
};
