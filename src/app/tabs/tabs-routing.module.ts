import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';
import { ListSearchPage } from '../pages/list-search/list-search.page';
import { AddFeaturedPage } from '../pages/add-featured/add-featured.page';
import { UpdateDeletePage } from '../pages/update-delete/update-delete.page';
import { PrivacySecurityPage } from '../pages/privacy-security/privacy-security.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'list-search',
        component: ListSearchPage
      },
      {
        path: 'add-featured',
        component: AddFeaturedPage
      },
      {
        path: 'update-delete',
        component: UpdateDeletePage
      },
      {
        path: 'privacy-security',
        component: PrivacySecurityPage
      },
      {
        path: '',
        redirectTo: 'list-search',
        pathMatch: 'full'
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TabsRoutingModule {}
