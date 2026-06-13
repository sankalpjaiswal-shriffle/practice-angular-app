import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { Day1PageComponent } from './pages/day-1-page/day-1-page.component';
import { Day2PageComponent } from './pages/day-2-page/day-2-page.component';
import { Day3PageComponent } from './pages/day-3-page/day-3-page.component';
import { FoodComponentComponent } from './day-3-task/food-component/food-component.component';
import { FoodDetailsComponent } from './day-3-task/food-details/food-details.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'day1',
    component: Day1PageComponent,
  },
  {
    path: 'day2',
    component: Day2PageComponent,
  },
  {
    path: 'day3',
    component: Day3PageComponent,
  },
  {
    path: 'food',
    component: FoodComponentComponent,
  },
  {
    path: 'food/:id',
    component: FoodDetailsComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
