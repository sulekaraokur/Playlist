import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Sidebar } from './components/sidebar/sidebar';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Sidebar,CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'] // dikkat: styleUrl değil styleUrls olacak!
})
export class App {
  sidebarOpen = false;
}
