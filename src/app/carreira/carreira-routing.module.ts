import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CarreiraPage } from './carreira.page';

const routes: Routes = [
  {
    path: '',
    component: CarreiraPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CarreiraPageRoutingModule {}
