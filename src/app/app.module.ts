import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Day1TaskComponent } from './day-1-task/day-1-task.component';
import { FormsModule } from '@angular/forms';
import { PracticeDay2Component } from './day-2-task/practice-day-2/practice-day-2.component';
import { HomeComponent } from './home/home.component';
import { Day3TaskComponent } from './day-3-task/day-3-task.component';
import { FoodComponentComponent } from './day-3-task/food-component/food-component.component';
import { FoodDetailsComponent } from './day-3-task/food-details/food-details.component';
import { Day1PageComponent } from './pages/day-1-page/day-1-page.component';
import { Day2PageComponent } from './pages/day-2-page/day-2-page.component';
import { Day3PageComponent } from './pages/day-3-page/day-3-page.component';

@NgModule({
  declarations: [
    AppComponent,
    Day1TaskComponent,
    PracticeDay2Component,
    HomeComponent,
    Day1PageComponent,
    Day2PageComponent,
    Day3TaskComponent,
    Day3PageComponent,
    FoodComponentComponent,
    FoodDetailsComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
