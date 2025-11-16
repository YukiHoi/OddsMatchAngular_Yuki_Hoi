import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { HomeListComponent } from './home-list/home-list';
import { HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [],
  imports: [
    BrowserModule,
    CommonModule,
    HttpClientModule,
    HomeListComponent    
  ],
  providers: [],
  bootstrap: [HomeListComponent]
})
export class AppModule {}
