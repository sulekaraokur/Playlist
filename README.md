# Playlist

A music playlist web app built with **Angular 20** and **Angular Material** during my web development internship at HeyTechnology (summer 2025).

Users can browse mood-based song recommendations, create their own playlists, add songs to them, and keep a list of favourites. All data is saved in the browser, so playlists persist between visits.

<!-- Add a screenshot here: save one as docs/screenshot.png and uncomment the next line -->
<!-- ![Playlist home page](docs/screenshot.png) -->

## Features

- **Mood-based recommendations:** the home page groups songs by mood (happy, chill, sad) with cover art, duration and a link to listen
- **Playlist management:** create, rename and delete playlists, each with an optional description
- **Add to playlist:** pick a target playlist from a dialog when adding a song
- **Playlist detail page:** view and remove the songs in a playlist
- **Favourites:** mark songs as favourites and see them on one page, with duplicates across playlists merged
- **Persistent data:** playlists and the active playlist are stored in `localStorage`

## Tech stack

| Area | Used |
| --- | --- |
| Framework | Angular 20 (standalone components) |
| Language | TypeScript |
| UI | Angular Material (dialogs, snack bars, icons), CSS |
| Routing | Angular Router |
| State and storage | Injectable service + browser `localStorage` |
| Testing | Karma + Jasmine (component spec files) |

## Project structure

```
src/app/
├── components/
│   ├── home-page/                 # mood-based recommendations
│   ├── playlist-list/             # all songs
│   ├── playlist-detail/           # single playlist view (/playlist/:id)
│   ├── favorites-page/            # favourite songs
│   ├── playlist-form/             # add a song
│   ├── navbar/, sidebar/          # layout
│   └── *-dialog/                  # create, rename, select and confirm dialogs
├── models/                        # Playlist and Song interfaces
├── services/playlist.service.ts   # playlist logic and persistence
└── app.routes.ts                  # routes
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Home with recommendations |
| `/songs` | All songs |
| `/favorites` | Favourites |
| `/add` | Add a song |
| `/playlist/:id` | Playlist detail |

## Running locally

Requirements: Node.js 20+ and npm.

```bash
git clone https://github.com/sulekaraokur/Playlist.git
cd Playlist
npm install
npm start
```

Then open http://localhost:4200.

Run the unit tests with `npm test`.

## What I'd improve next

- Move storage from `localStorage` to a backend API so playlists can be shared between users
- Add search and sorting within playlists
- Expand unit test coverage for `PlaylistService`
