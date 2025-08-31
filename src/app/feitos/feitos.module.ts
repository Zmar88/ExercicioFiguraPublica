import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FeitosPageRoutingModule } from './feitos-routing.module';

import { FeitosPage } from './feitos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FeitosPageRoutingModule
  ],
  declarations: [FeitosPage]
})
export class FeitosPageModule {}
