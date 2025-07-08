import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Playlist } from '../../models/playlist';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { MatDialogContent } from '@angular/material/dialog';
import { MatDialogActions } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-playlist-select-dialog',
  standalone: true,
  imports: [MatFormFieldModule, 
    MatDialogContent,
    MatSelectModule, 
    MatButtonModule, 
    FormsModule,
    MatDialogActions,
    CommonModule,
    MatIcon,
  ],
  template: `
    <h1 mat-dialog-title>All Playlists</h1>
    <mat-dialog-content>
      <mat-form-field appearance="outline" class="w-100">
        <mat-label>Choose a playlist</mat-label>
        <mat-select [(ngModel)]="selectedPlaylistId">
          <mat-option *ngFor="let pl of playlists" [value]="pl.id">
            {{ pl.name }}
          </mat-option>
        </mat-select>
      </mat-form-field>
    </mat-dialog-content>

    <!-- 1) Yeni Playlist Butonu -->
    <mat-dialog-actions align="start">
      <button mat-button (click)="createNew()">  
        <mat-icon>playlist_add</mat-icon>
        Yeni Playlist Oluştur
      </button>
    </mat-dialog-actions>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Cancel</button>
      <button mat-raised-button
              color="primary"
              [disabled]="!selectedPlaylistId"
              (click)="choose()">
        Add
      </button>
    </mat-dialog-actions>
  `
})
export class PlaylistSelectDialogComponent {
  selectedPlaylistId: string | null = null;
  playlists: Playlist[] = [];

  constructor(
   public dialogRef: MatDialogRef<PlaylistSelectDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { playlists: Playlist[] }
  ) {
    this.playlists = data.playlists;
  }

  choose() {
    this.dialogRef.close(this.selectedPlaylistId);
  }

   createNew() {
    this.dialogRef.close('CREATE_NEW');
  }
}
