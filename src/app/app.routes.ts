import { Routes } from '@angular/router';
import { DuckPagePage } from './pages/duck-page/duck-page.page';
import { DuckDetailsPage } from './pages/duck-details/duck-details.page';

export const routes: Routes = [

{path:"",component:DuckPagePage},
{path:"details",component:DuckDetailsPage}


];
