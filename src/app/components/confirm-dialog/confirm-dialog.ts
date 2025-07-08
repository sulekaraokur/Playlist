import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogActions } from '@angular/material/dialog';
import { MatDialogContent } from '@angular/material/dialog';
import { MatDialogClose } from '@angular/material/dialog';



@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [MatButtonModule,
      MatDialogActions,
      MatDialogContent,
      MatDialogClose],
      
  template: `
    <h2 mat-dialog-title>{{ data.title || 'Are you sure?' }}</h2>
    <mat-dialog-content>
      <p>{{ data.message || 'This action cannot be undone.' }}</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button  [mat-dialog-close]="false">No</button>
      <button mat-raised-button color="warn" (click)="confirm()">Yes</button>
    </mat-dialog-actions>
  `
})
export class ConfirmDialogComponent {
  constructor(
    private dialogRef: MatDialogRef<ConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { title?: string; message?: string }
  ) {}
  confirm() {
    this.dialogRef.close(true);
  }
}
