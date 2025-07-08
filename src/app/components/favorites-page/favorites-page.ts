import { Component } from '@angular/core';
import { PlaylistService } from '../../services/playlist.service';
import { Song } from '../../models/song';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { DragDrop, DragDropModule } from '@angular/cdk/drag-drop';
import { CdkDragDrop,moveItemInArray } from '@angular/cdk/drag-drop';
// import { DomSanitizer,SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-favorites-page',
  standalone: true,
  imports: [CommonModule, 
    MatCardModule, 
    MatButtonModule, 
    MatIcon, 
    RouterLink,
    DragDropModule],
  templateUrl: './favorites-page.html',
  styleUrls: ['./favorites-page.css']
})
export class FavoritesPage {
  favoriteSongs: Song[] = [];

  

  constructor(private playlistService: PlaylistService  ) {}

  ngOnInit() {
    this.updateFavorites();
  }

  ngDoCheck() {
    this.updateFavorites();
  }

  private updateFavorites() {
  const allFavs = this.playlistService.getAllFavoriteSongs();
  const order = JSON.parse(localStorage.getItem('favoriteSongsOrder') || '[]') as number[];

  // Eğer localStorage'da sıralama varsa, ona göre sırala
  if (order.length) {
    // Şarkı ID’lerine göre sırala, kalanları sona ekle
    this.favoriteSongs = order
      .map(id => allFavs.find(song => song.id === id))
      .filter(song => !!song) as Song[];
    // LocalStorage'da olmayan yeni eklenen favorileri sona ekle
    this.favoriteSongs.push(...allFavs.filter(song => !order.includes(song.id)));
  } else {
    this.favoriteSongs = allFavs;
  }
}


  // Tüm playlistlerde arayıp favoriden kaldır
  toggleFavorite(song: Song) {
    this.playlistService.removeFromFavorites(song.id);
    this.updateFavorites();
    // Snackbar veya alert ile istersen "Favoriden çıkarıldı!" mesajı verirsin.
  }

  // Bonus: Silme de playlistte arayıp silmeli!
  deleteSong(songId: number) {
    // Tüm playlistlerde arayıp sil
    for (const playlist of this.playlistService.getAllPlaylists()) {
      const songIndex = playlist.songs.findIndex(s => s.id === songId);
      if (songIndex > -1) {
        playlist.songs.splice(songIndex, 1);
        this.playlistService.saveToStorage();
        break;
      }
    }
    this.updateFavorites();
  }

  setDefaultSongCover(event: Event) {
  (event.target as HTMLImageElement).src = 'assets/default-cover.jpg';
}


drop(event: CdkDragDrop<Song[]>) {
  moveItemInArray(this.favoriteSongs, event.previousIndex, event.currentIndex);
  localStorage.setItem('favoriteSongsOrder', JSON.stringify(this.favoriteSongs.map(song => song.id)));
}


  
}
