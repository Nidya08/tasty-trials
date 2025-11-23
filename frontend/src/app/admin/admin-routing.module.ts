import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { RecipeListComponent } from './recipe-list/recipe-list.component';
import { ManageRecipeComponent } from './manage-recipe/manage-recipe.component';
import { UsersComponent } from './users/users.component';
import { DownloadComponent } from './download/download.component';
import { RequestComponent } from './request/request.component';

const routes: Routes = [
  // http://localhost:4200/admin/
  {path:"",component:DashboardComponent},
  {path:"all-recipes",component:RecipeListComponent},
  {path:"recipe/add",component:ManageRecipeComponent},
  {path:"recipe/:id/edit",component:ManageRecipeComponent},
  {path:"all-users",component:UsersComponent},
  {path:"all-downloads",component:DownloadComponent},
  {path:"all-requests",component:RequestComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
