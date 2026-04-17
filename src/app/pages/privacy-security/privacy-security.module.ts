import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { PrivacySecurityPage } from './privacy-security.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule
  ],
  declarations: [PrivacySecurityPage],
  exports: [PrivacySecurityPage]
})
export class PrivacySecurityPageModule {}
