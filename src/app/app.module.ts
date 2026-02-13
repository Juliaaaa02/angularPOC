import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TaskRepository } from './core/domain/repositories/task.repository';
import { TaskRepositoryImpl } from './data/repositories/task.repository.impl';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule, 
    BrowserAnimationsModule,
    FormsModule,
    AppRoutingModule
  ],
  providers: [
    { provide: TaskRepository, useClass: TaskRepositoryImpl }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
