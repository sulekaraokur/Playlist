import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDialogContent } from '@angular/material/dialog';
import { MatDialogActions } from '@angular/material/dialog';

@Component({
  selector: 'app-playlist-rename-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    FormsModule,
    MatDialogContent,
    MatDialogActions,
    

  ],
  template: `
    <h2 mat-dialog-title>Rename Playlist</h2>
<mat-dialog-content>
  <mat-form-field appearance="outline" style="width:100%">
    <mat-label>Playlist Name</mat-label>
    <input matInput [(ngModel)]="playlistName" autofocus />
  </mat-form-field>
</mat-dialog-content>
<mat-dialog-actions align="end">
  <button mat-button type="button" (click)="dialogRef.close()">Cancel</button>


  <button mat-raised-button color="primary" [disabled]="!playlistName.trim()" (click)="save()">Save</button>
</mat-dialog-actions>
  `
})
export class PlaylistRenameDialogComponent {
  playlistName: string = '';
  constructor(
    public dialogRef: MatDialogRef<PlaylistRenameDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { currentName: string }
  ) {
    this.playlistName = data.currentName;
  }
  save() {
    this.dialogRef.close(this.playlistName.trim());
  }
}
