import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PlaylistService } from '../../services/playlist.service';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { MatDividerModule } from '@angular/material/divider';
import { Playlist } from '../../models/playlist';
import { Song } from '../../models/song';
import { CreatePlaylistDialogComponent } from '../create-playlist-dialog/create-playlist-dialog';

@Component({
  selector: 'app-playlist-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    MatSnackBarModule,
    MatDialogModule,
    MatSelectModule,
    MatDividerModule,
  ],
  templateUrl: './playlist-form.html',
  styleUrls: ['./playlist-form.css']
})
export class PlaylistForm {

  playlists: Playlist[] = [];
  selectedPlaylistId: string | null = null;

  newSong: Song = {
    id: 0,
    title: '',
    artist: '',
    duration: '',
    coverUrl: '',
    isFavorite: false
  };

  constructor(
    private playlistService: PlaylistService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog
  ) {
    this.playlists = this.playlistService.getAllPlaylists(); // Servisinde böyle bir method yoksa eklemelisin!
  }

  openCreatePlaylistDialog() {
  const dialogRef = this.dialog.open(CreatePlaylistDialogComponent, { width: '350px' });
  dialogRef.afterClosed().subscribe(result => {
    if (result) {
      this.playlistService.createPlaylist(result.name, result.description);
      this.playlists = this.playlistService.getAllPlaylists(); // <-- DİZİYİ BAŞTAN AL, PUSH YAPMA!
      // Yeni eklenen playlist'i otomatik seçmek için:
      const last = this.playlists[this.playlists.length - 1];
      this.selectedPlaylistId = last?.id || null;
      this.snackBar.open('Yeni playlist oluşturuldu!', 'OK', { duration: 1800 });
    }
  });
}


  addSong() {
    if (!this.selectedPlaylistId) {
      this.snackBar.open('Lütfen önce bir playlist seç!', 'OK', { duration: 2000 });
      return;
    }
    this.newSong.id = Date.now();
    this.playlistService.addSongToPlaylist(this.selectedPlaylistId, { ...this.newSong });
    this.snackBar.open('The song is added!', 'OK', { duration: 1800 });
    this.resetForm();
  }

  resetForm() {
    this.newSong = {
      id: 0,
      title: '',
      artist: '',
      duration: '',
      coverUrl: '',
      isFavorite: false
    };
  }
}
