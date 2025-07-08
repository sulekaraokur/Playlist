import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  standalone: true,
  selector: 'app-sidebar',
  imports: [CommonModule, RouterLink, MatIconModule, MatButtonModule, MatSlideToggleModule],
  templateUrl: './sidebar.html', // ---- SADECE BU!
  styleUrls: ['./sidebar.css']
})
export class Sidebar {
  @Output() close = new EventEmitter<void>();
  isDark = false;

  ngOnInit(){
    this.isDark = localStorage.getItem('theme') === 'dark';
    this.setTheme(this.isDark);
  }

  toggleTheme(isDark: boolean) {
    this.isDark = isDark;
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  this.setTheme(isDark);
  
  }

  setTheme(isDark: boolean) {
    document.body.classList.toggle('dark-mode', isDark);
    document.body.classList.toggle('light-mode', !isDark);
  }

 
}
