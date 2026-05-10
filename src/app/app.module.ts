import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Day1TaskComponent } from './day-1-task/day-1-task.component';
import { FormsModule } from '@angular/forms';
import { PracticeDay2Component } from './day-2-task/practice-day-2/practice-day-2.component';

@NgModule({
  declarations: [AppComponent, Day1TaskComponent, PracticeDay2Component],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
