import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CarreiraPageRoutingModule } from './carreira-routing.module';

import { CarreiraPage } from './carreira.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CarreiraPageRoutingModule
  ],
  declarations: [CarreiraPage]
})
export class CarreiraPageModule {}
