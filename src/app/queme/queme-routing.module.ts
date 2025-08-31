import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { QuemePage } from './queme.page';

const routes: Routes = [
  {
    path: '',
    component: QuemePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class QuemePageRoutingModule {}
