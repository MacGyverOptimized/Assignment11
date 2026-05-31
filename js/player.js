class Jukebox {
    constructor() {
        this.albums = []
    }

    addAlbum(album) {
        this.albums.push(album)
    }

    favoriteAlbum() {
        let max = -1, fav
        for (let i = 0; i < this.albums.length; i++) {
            if (this.albums[i].played > max) {
                max = this.albums[i].played
                fav = this.albums[i]
            }
        }
        if (!fav || fav.played === 0) {
            return "No albums have been played yet!"
        }
        return fav.display()
    }
}

class Album {
    constructor(artist, title) {
        this.artist = artist
        this.title  = title
        this.played = 0
    }

    play() {
        this.played += 1
    }

    display() {
        return `${this.artist} — ${this.title}. Played ${this.played} time(s).`
    }
}

// ── Data ──────────────────────────────────────────────────────────────────────
// Store artists/albums in a plain array of objects
const albumData = [
    { artist: 'Operation Ivy',   title: 'Energy' },
    { artist: 'Blink-182',       title: 'Dude Ranch' },
    { artist: 'New Found Glory', title: 'Sticks and Stones' },
    { artist: 'The Offspring',   title: 'Smash' },
    { artist: 'Green Day',       title: 'Dookie' }
]

// ── Bootstrap ─────────────────────────────────────────────────────────────────
const jbox = new Jukebox()

// Programmatically create Album instances from the data array and add to player
albumData.forEach(data => {
    jbox.addAlbum(new Album(data.artist, data.title))
})

// ── DOM Setup (runs after the page has loaded) ────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {

    // --- Dropdown ---
    const select = document.createElement('select')
    select.id = 'albumSelect'

    // Placeholder option
    const placeholder = document.createElement('option')
    placeholder.value    = ''
    placeholder.textContent = '-- Select an album --'
    placeholder.disabled = true
    placeholder.selected = true
    select.appendChild(placeholder)

    // Bind the album array to the dropdown
    jbox.albums.forEach((album, index) => {
        const option = document.createElement('option')
        option.value = index                               // index maps to jbox.albums[i]
        option.textContent = `${album.artist} — ${album.title}`
        select.appendChild(option)
    })

    // --- Play Button ---
    const playBtn = document.createElement('button')
    playBtn.textContent = '▶ Play'
    playBtn.addEventListener('click', () => {
        const idx = select.value
        if (idx === '') {
            alert('Please select an album first.')
            return
        }
        jbox.albums[idx].play()
        alert(`Now playing: ${jbox.albums[idx].display()}`)
    })

    // --- Show Favorite Button ---
    const favBtn = document.createElement('button')
    favBtn.textContent = '⭐ Show My Favorite Album'
    favBtn.addEventListener('click', () => {
        document.getElementById('favoriteAlbum').textContent =
            `Your favorite album: ${jbox.favoriteAlbum()}`
    })

    // --- Inject into the page ---
    const body = document.body
    body.insertBefore(select,  body.querySelector('p'))
    body.insertBefore(document.createElement('br'), body.querySelector('p'))
    body.insertBefore(playBtn, body.querySelector('p'))
    body.insertBefore(document.createElement('br'), body.querySelector('p'))
    body.insertBefore(favBtn,  body.querySelector('p'))
})
