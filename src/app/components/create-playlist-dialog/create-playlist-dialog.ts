import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
@Component({
  selector: 'app-create-playlist-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatButtonModule,
    MatIcon
  ],
  template: `
    <h2 mat-dialog-title>Create a New Playlist <mat-icon>heart</mat-icon></h2>
    <mat-dialog-content>
      <mat-form-field appearance="outline" class="w-100">
        <mat-label>Name of the pl</mat-label>
        <input matInput [(ngModel)]="playlistName" />
      </mat-form-field>
      <mat-form-field appearance="outline" class="w-100">
        <mat-label>Description</mat-label>
        <textarea matInput [(ngModel)]="playlistDesc"></textarea>
      </mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" [disabled]="!playlistName" (click)="create()">Create</button>
    </mat-dialog-actions>
  `
})
export class CreatePlaylistDialogComponent {
  playlistName = '';
  playlistDesc = '';
  constructor(private dialogRef: MatDialogRef<CreatePlaylistDialogComponent>) {}

  create() {
    this.dialogRef.close({
      name: this.playlistName,
      description: this.playlistDesc
    });
  }
}
