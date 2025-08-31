import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { QuemePageRoutingModule } from './queme-routing.module';

import { QuemePage } from './queme.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    QuemePageRoutingModule
  ],
  declarations: [QuemePage]
})
export class QuemePageModule {}
