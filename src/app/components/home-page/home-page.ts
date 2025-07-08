import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { MatIconModule } from '@angular/material/icon'; 
import { CommonModule } from '@angular/common';
import { Song } from '../../models/song';
import { PlaylistService } from '../../services/playlist.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { PlaylistSelectDialogComponent } from '../playlist-select-dialog/playlist-select-dialog';
import { MatDialogModule } from '@angular/material/dialog';


interface RecSong {
  title: string;
  artist: string;
  mood: 'happy' | 'chill' | 'sad';
  url: string;
  coverUrl:string;
  duration:string;
}

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink,
    MatIcon,
    MatIconModule,
    CommonModule,
    MatSnackBarModule,
    MatDialogModule,
  
  ],
  templateUrl: './home-page.html',
  styleUrls: ['./home-page.css']
})
export class HomePage {
  moodSongs: RecSong[] = [
  // Happy
  {
    title: "Darlin'",
    artist: "The Beach Boys",
    mood: "happy",
    url: "https://music.youtube.com/watch?v=ZoY8pdDFA54",
    coverUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/c/cd/Beach_Boys_-_Darlin%27.jpg/250px-Beach_Boys_-_Darlin%27.jpg",
    duration: "2:12" // :contentReference[oaicite:0]{index=0}
  },
  {
    title: "Delisin",
    artist: "Mert Demir",
    mood: "happy",
    url: "https://music.youtube.com/watch?v=lkRk4QJt7AE&list=OLAK5uy_moycgvGa66zgzPQHOk0IV7vQwj7JLCakU",
    coverUrl: "https://img.youtube.com/vi/lkRk4QJt7AE/hqdefault.jpg",
    duration: "2:21" // :contentReference[oaicite:1]{index=1}
  },
  {
    title: "Family Affair",
    artist: "Mary J. Blige",
    mood: "happy",
    url: "https://music.youtube.com/watch?v=byFdFFgTnCc&list=LM",
    coverUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/b/bf/Family_Affair_%28Mary_J._Blige_song%29.jpg/250px-Family_Affair_%28Mary_J._Blige_song%29.jpg",
    duration: "4:25" // :contentReference[oaicite:2]{index=2}
  },
  {
    title: "Die With A Smile",
    artist: "Lady Gaga & Bruno Mars",
    mood: "happy",
    url: "https://music.youtube.com/watch?v=DlFXDl_ROAM&list=RDAMPLOLAK5uy_l0on1AnJskJL2j459EhM8z7AO7ckuerm8",
    coverUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/1/12/Lady_Gaga_and_Bruno_Mars_-_Die_with_a_Smile.png/250px-Lady_Gaga_and_Bruno_Mars_-_Die_with_a_Smile.png",
    duration: "4:11" // :contentReference[oaicite:3]{index=3}
  },

  {
  title: "Get Lucky",
  artist: "Daft Punk",
  mood: "happy",
  url: "https://music.youtube.com/watch?v=5NV6Rdv1a3I",
  coverUrl: "https://img.youtube.com/vi/5NV6Rdv1a3I/hqdefault.jpg",
  duration: "6:09"
},
{
  title: "Şımarık",
  artist: "Tarkan",
  mood: "happy",
  url: "https://music.youtube.com/watch?v=JJPlzNajdUs&si=M63PyPFYAwqUk8ck",
  coverUrl: "https://lh3.googleusercontent.com/_IAlJw4omjfbrYBcTXat1uS-J3YWDb3wQmXqQTrcYQhLwzKnuBefZowooBGSOOU-3Vt3YO9eEzbTp_87EA=w120-h120-l90-rj",
  duration: "3:57"
},
{
  title: "Sarıl Bana",
  artist: "Ajda Pekkan",
  mood: "happy",
  url: "https://music.youtube.com/watch?v=EAtdxFy7mag",
  coverUrl: "https://img.youtube.com/vi/EAtdxFy7mag/hqdefault.jpg",
  duration: "3:40"
},
{
  title: "Dancing Queen",
  artist: "ABBA",
  mood: "happy",
  url: "https://music.youtube.com/watch?v=xFrGuyw1V8s",
  coverUrl: "https://img.youtube.com/vi/xFrGuyw1V8s/hqdefault.jpg",
  duration: "3:50"
},
{
  title: "Copacabana (At the Copa)",
  artist: "Barry Manilow",
  mood: "happy",
  url: "https://music.youtube.com/watch?v=f_-_9GGl0_I&si=6S10-5xhB0MK7pok",
  coverUrl: "https://lh3.googleusercontent.com/KXb298TG7kHebvHy4rEaCJ0PnocQk32N-YcDgninpQYTElev7pCPRHl65xm_U8gSCrd9n59dlZrDSVgOKA=w120-h120-l90-rj",
  duration: "5:46"
},

  // Chill
  {
    title: "Her",
    artist: "JVKE",
    mood: "chill",
    url: "https://music.youtube.com/watch?v=xITJ35Kwpv4&list=LM",
    coverUrl: "https://img.youtube.com/vi/xITJ35Kwpv4/hqdefault.jpg",
    duration: "2:51" // :contentReference[oaicite:4]{index=4}
  },
  {
    title: "Re",
    artist: "Mor ve Ötesi",
    mood: "chill",
    url: "https://music.youtube.com/watch?v=OsQk-oYw_1s",
    coverUrl: "https://upload.wikimedia.org/wikipedia/en/2/2b/Morveotesi_dunyayalansoyluyor.jpg",
    duration: "3:39" // :contentReference[oaicite:5]{index=5}
  },
  {
    title: "Comfortable",
    artist: "Victor Ray",
    mood: "chill",
    url: "https://music.youtube.com/watch?v=SVNzzi1U3GQ&list=RDAMPLOLAK5uy_l0on1AnJskJL2j459EhM8z7AO7ckuerm8",
    coverUrl: "https://img.youtube.com/vi/SVNzzi1U3GQ/hqdefault.jpg",
    duration: "3:48" // :contentReference[oaicite:6]{index=6}
  },
  {
    title: "Tell Me Why",
    artist: "Gotts Street Park & Olive Jones",
    mood: "chill",
    url: "https://music.youtube.com/watch?v=pkIoPUxZ_x0&list=RDAMPLOLAK5uy_l0on1AnJskJL2j459EhM8z7AO7ckuerm8",
    coverUrl: "https://img.youtube.com/vi/pkIoPUxZ_x0/hqdefault.jpg",
    duration: "3.52" // Süre bilgisi araştırılıyor
  },

  {
  title: "Ses Etme",
  artist: "Athena",
  mood: "chill",
  url: "https://music.youtube.com/watch?v=NqUWV2NgZpI&si=gZm45uRgo8GiOsVM",
  coverUrl: "https://lh3.googleusercontent.com/EzG3oJ5CA-bePZ9PT5sEc5g9AftNQ9-sZ8muDjXSpbAB16pRdYdlTmqSDWMdk2GDEvUSoAtYYi8gUXKP=w120-h120-l90-rj",
  duration: "3:48"
},
{
  title: "Pis",
  artist: "Athena",
  mood: "chill",
  url: "https://music.youtube.com/watch?v=f3olvcC_Ho4&si=7bW9fgsTmexaxJnT",
  coverUrl: "https://lh3.googleusercontent.com/q0I3I5avJ4ZSviWt0g259e6bJesHMpx0Ejeepq2wMty25RXlXlxsdDoDSzakYIu5rasJNfPXQfwjw0o=w544-h544-l90-rj",
  duration: "3.57"
},
{
  title: "Üsküdar Sahildeyim",
  artist: "Ahiyan",
  mood: "chill",
  url: "https://music.youtube.com/watch?v=TiMMMZeFqZE&si=ahknhYJJZp7z9joX",
  coverUrl: "https://lh3.googleusercontent.com/zyTmGLn5kb5Fm1DibpjqyOIJqxAG9DPiLws7eVXgPv3wa72pehcWHST4DsUApUC0iZ0cp0X11tYp1Fo=w544-h544-l90-rj",
  duration: "3:28"
},
{
  title: "Pink + White",
  artist: "Frank Ocean",
  mood: "chill",
  url: "https://music.youtube.com/watch?v=uzS3WG6__G4",
  coverUrl: "https://img.youtube.com/vi/uzS3WG6__G4/hqdefault.jpg",
  duration: "3:04"
},
{
  title: "Benim Hâlâ Umudum Var",
  artist: "Mazhar Alanson",
  mood: "chill",
  url: "https://music.youtube.com/watch?v=L2fm-kwywPs&si=AmCf3krS1oVhYC8Z",
  coverUrl: "https://lh3.googleusercontent.com/9Ak6jzSjgTeuhWHbsjK-zCjHfi4DS7EfyqaiB_tf7QEtp3ewM6EikHnqJJgpYzvY-ztIdIiB1nsSoWSyJg=w120-h120-l90-rj",
  duration: "3:37"
},

  {
  title: "Don't Cry",
  artist: "Guns N' Roses",
  mood: "sad",
  url: "https://music.youtube.com/watch?v=G-oRhCHID_4&list=LM",
  coverUrl: "https://upload.wikimedia.org/wikipedia/en/thumb/4/49/Don%27t_Cry_by_Guns_N%27_Roses_US_CD.jpg/250px-Don%27t_Cry_by_Guns_N%27_Roses_US_CD.jpg",
  duration: "4:45" // :contentReference[oaicite:0]{index=0}
},
{
  title: "Dağıldım Sonunda",
  artist: "Mert Demir",
  mood: "sad",
  url: "https://music.youtube.com/watch?v=lW9gsT6_NaI&list=LM",
  coverUrl: "https://img.youtube.com/vi/lW9gsT6_NaI/hqdefault.jpg",
  duration: "3:45" // :contentReference[oaicite:1]{index=1}
},
{
  title: "One More Shot",
  artist: "Cil",
  mood: "sad",
  url: "https://music.youtube.com/watch?v=bZJrbbkklw8&list=LM",
  coverUrl: "https://img.youtube.com/vi/bZJrbbkklw8/hqdefault.jpg",
  duration: "2:21" // :contentReference[oaicite:2]{index=2}
},
{
  title: "Niyə Belə Uzundur Bu Yollar",
  artist: "No Land",
  mood: "sad",
  url: "https://music.youtube.com/watch?v=GZM_rubhrS8&list=LM",
  coverUrl: "https://img.youtube.com/vi/GZM_rubhrS8/hqdefault.jpg",
  duration: "3:49" // :contentReference[oaicite:3]{index=3}
},
{
  title: "Amor",
  artist: "Derik Fein",
  mood: "sad",
  url: "https://music.youtube.com/watch?v=lzRU-kbl15k&list=RDAMPLOLAK5uy_l0on1AnJskJL2j459EhM8z7AO7ckuerm8",
  coverUrl: "https://img.youtube.com/vi/lzRU-kbl15k/hqdefault.jpg",
  duration: "3:33" // :contentReference[oaicite:4]{index=4}
},
{
  title: "Melekler Ölmez",
  artist: "Mor ve Ötesi",
  mood: "sad",
  url: "https://music.youtube.com/watch?v=eEAx2_vfQX0&si=DK9BRI_9QbiM9HXZ",
  coverUrl: "https://lh3.googleusercontent.com/86DxiOjHyjEozNIJSZtI6pGq5yGiia3y-u_ZqjjaeHFppRdjbhoUXQixX5YvPUZn-LgcYzDbu2VJLw=w120-h120-l90-rj",
  duration: "3:39"
},
{
  title: "Gitme",
  artist: "Dolu Kadehi Ters Tut",
  mood: "sad",
  url: "https://music.youtube.com/watch?v=V6S2wEv5y6c",
  coverUrl: "https://img.youtube.com/vi/V6S2wEv5y6c/hqdefault.jpg",
  duration: "3:28"
},
{
  title: "Indigo Night",
  artist: "Tamino",
  mood: "sad",
  url: "https://music.youtube.com/watch?v=Ywj5305omOQ&si=Ok7jS_ktscVAJRHZ",
  coverUrl: "https://lh3.googleusercontent.com/Ik3dt-1lrcum8ISN5oiykMHmhZGIbRGhAtUawJ9gnrUQw79teHZ8e4CsHpSLGpq_rG3oE_L2RCkfgg9Crg=w120-h120-l90-rj",
  duration: "4:15"
},
{
  title: "Galibi Sen",
  artist: "İzel",
  mood: "sad",
  url: "https://music.youtube.com/watch?v=nRUdXXVpTjk&si=cfNs9TV7XLUueyco",
  coverUrl: "https://lh3.googleusercontent.com/XfJpjojX49xiI4VCbb5LArr9VeJnL0K8Bu4JufnIg79VzviAtH_B7erjGMF8Q5n2aeRVA_6WDQZR1LQKAQ=w120-h120-l90-rj",
  duration: "3:40"
},
{
  title: "Koyu",
  artist: "Şebnem Ferah",
  mood: "sad",
  url: "https://music.youtube.com/watch?v=UqEU610qu_k",
  coverUrl: "https://img.youtube.com/vi/UqEU610qu_k/hqdefault.jpg",
  duration: "6:11"
}
  ];


  recommendedSong: RecSong | null = null;
  feedbackMsg: string = '';  
  addedRecommendedSong: boolean = false; // Butonu disable yapmak için
   
  
  constructor(private playlistService: PlaylistService, private snackBar: MatSnackBar,private dialog:MatDialog) {}

   isSongInActivePlaylist(song: RecSong | null): boolean {
     if (!song) return false;
    return this.playlistService.getAllPlaylists().some(
      pl => pl.songs.some(
        s => s.title === song.title && s.artist === song.artist
      )
    );
  }

  get activePlaylist() {
    return this.playlistService.getActivePlaylist();
  }

   addRecommendedSongToPlaylist() {
  if (!this.recommendedSong) return;

  // Dialog’dan playlist seçimini al
  const playlists = this.playlistService.getAllPlaylists();
  const dialogRef = this.dialog.open(PlaylistSelectDialogComponent, {
    width: '350px',
    data: { playlists }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (!result) {
      // İptal edildiyse çık
      return;
    }

    // Eklenecek Song objesini hazırla
    const song: Song = {
      id: Date.now(),
      title: this.recommendedSong!.title,
      artist: this.recommendedSong!.artist,
      duration: this.recommendedSong!.duration,
      coverUrl: this.recommendedSong!.coverUrl,
      isFavorite: false
    };

    // Hedef playlist ID’sini belirle
    let targetPlaylistId: string;
    if (result === 'CREATE_NEW') {
      const defaultName = `Recommended: ${song.title}`;
      const newPl = this.playlistService.createPlaylist(defaultName);
      targetPlaylistId = newPl.id;
    } else {
      targetPlaylistId = result as string;
    }

    // Seçilen playlist’in mevcut şarkılarını al
    const targetPl = this.playlistService.getPlaylistById(targetPlaylistId);
    if (!targetPl) {
      this.snackBar.open('Playlist bulunamadı!', '', { duration: 2000 });
      return;
    }

    // Aynı title+artist var mı kontrol et
    const duplicate = targetPl.songs.some(
      s => s.title === song.title && s.artist === song.artist
    );
    if (duplicate) {
      this.snackBar.open(
        `"${song.title}" zaten bu listede var!`,
        'Kapat',
        { duration: 2000 }
      );
      return;
    }

    // Ekle ve bildir
    this.playlistService.addSongToPlaylist(targetPlaylistId, song);
    const msg = (result === 'CREATE_NEW')
      ? `"${targetPl.name}" oluşturuldu ve şarkı eklendi!`
      : 'Şarkı eklendi!';
    this.snackBar.open(msg, '', { duration: 2000 });
    this.addedRecommendedSong = true;
  });
}




  

   getSongsByMood(mood: string): RecSong[] {
    return this.moodSongs.filter(song => song.mood === mood);
  }

  recommend(mood: 'happy' | 'chill' | 'sad') {
    const songs = this.getSongsByMood(mood);
    if (songs.length === 0) {
      this.recommendedSong = null;
      this.feedbackMsg = 'No song found for that mood! Please add your own song.';
      return;
    }
    const random = Math.floor(Math.random() * songs.length);
    this.recommendedSong = songs[random];
    this.feedbackMsg = '';
    this.addedRecommendedSong = false; // Yeni şarkı seçildiğinde buton tekrar aktif olsun!
  }
}
