import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Day1TaskComponent } from './day-1-task/day-1-task.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [AppComponent, Day1TaskComponent],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
