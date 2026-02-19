import { Routes } from '@angular/router';
import { DuckPagePage } from './pages/duck-page/duck-page.page';
import { DuckDetailsPage } from './pages/duck-details/duck-details.page';
import { customGuardGuard } from './guards/custom-guard.guard';
import { DuckFormPage } from './pages/duck-form/duck-form.page';

export const routes: Routes = [

{path:"",component:DuckPagePage},
{path:"details/:duckId",component:DuckDetailsPage,canActivate:[customGuardGuard]},
{path:"form",component:DuckFormPage,canActivate:[customGuardGuard]}


];
