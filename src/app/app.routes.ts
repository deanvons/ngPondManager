import { Routes } from '@angular/router';
import { DuckPagePage } from './pages/duck-page/duck-page.page';
import { DuckDetailsPage } from './pages/duck-details/duck-details.page';
import { customGuardGuard } from './guards/custom-guard.guard';

export const routes: Routes = [

{path:"",component:DuckPagePage},
{path:"details/:duckId",component:DuckDetailsPage,canActivate:[customGuardGuard]}


];
