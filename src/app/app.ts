import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from "./sidebar/sidebar/sidebar";
import { Navbar } from './navbar/navbar/navbar';
import { Main } from './main/main/main';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar,Navbar,Main],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('TaskManagement');
}
