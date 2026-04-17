import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { TabsRoutingModule } from './tabs-routing.module';
import { TabsPage } from './tabs.page';
import { ListSearchPage } from '../pages/list-search/list-search.page';
import { AddFeaturedPage } from '../pages/add-featured/add-featured.page';
import { UpdateDeletePage } from '../pages/update-delete/update-delete.page';
import { PrivacySecurityPage } from '../pages/privacy-security/privacy-security.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    TabsRoutingModule
  ],
  declarations: [
    TabsPage,
    ListSearchPage,
    AddFeaturedPage,
    UpdateDeletePage,
    PrivacySecurityPage
  ],
  exports: [TabsPage]
})
export class TabsPageModule {}
