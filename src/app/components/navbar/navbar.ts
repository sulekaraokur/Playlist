import { Component,Output,EventEmitter,Input} from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';





@Component({
  standalone: true,
  selector: 'app-navbar',
  imports: [CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    RouterLink,
    
    ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
   @Input() hideMenu = false;
   @Output() menuClick = new EventEmitter<void>();
 
}
