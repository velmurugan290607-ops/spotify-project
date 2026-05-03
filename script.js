const songs = [
    {
        title: "Kanmoodi Thirakkumpothu BGM",
        artist: "Dinu Infinity",
        url: "https://res.cloudinary.com/dcecur1nm/video/upload/v1777833322/dinuinfinity-kanmoodi-thirakkumpothu-bgm-by-dinu-infinity-219007_akgvuh.mp3",
        cover: "1.jpeg"
    },
    {
        title: "Meow Meow Give Me Milk",
        artist: "Version 1",
        url: "https://res.cloudinary.com/dcecur1nm/video/upload/v1777833316/u_q2b5lx2vqb-meow-meow-give-me-milk-version-1-317260_ltjud6.mp3",
        cover: "2.jpeg"
    },
    {
        title: "Kanmoodi Thirakkumpothu BGM 2",
        artist: "Dinu Infinity",
        url: "https://res.cloudinary.com/dcecur1nm/video/upload/v1777833314/dinuinfinity-kanmoodi-thirakkumpothu-bgm-by-dinu-infinity-219007_qggbcl.mp3",
        cover: "1.jpeg"
    },
    {
        title: "Kanmoodi Thirakkumpothu BGM 3",
        artist: "Dinu Infinity",
        url: "https://res.cloudinary.com/dcecur1nm/video/upload/v1777833314/dinuinfinity-kanmoodi-thirakkumpothu-bgm-by-dinu-infinity-219007_1_ns3tux.mp3",
        cover: "2.jpeg"
    },
    {
        title: "Kanmoodi Thirakkumpothu BGM 4",
        artist: "Dinu Infinity",
        url: "https://res.cloudinary.com/dcecur1nm/video/upload/v1777833312/dinuinfinity-kanmoodi-thirakkumpothu-bgm-by-dinu-infinity-219007_1_ijqnqv.mp3",
        cover: "1.jpeg"
    },
    {
        title: "Kanmoodi Thirakkumpothu BGM 5",
        artist: "Dinu Infinity",
        url: "https://res.cloudinary.com/dcecur1nm/video/upload/v1777833192/dinuinfinity-kanmoodi-thirakkumpothu-bgm-by-dinu-infinity-219007_1_lvr9i7.mp3",
        cover: "2.jpeg"
    }
];

let currentSongIndex = 0;
let isPlaying = false;
let audio = new Audio(songs[currentSongIndex].url);

// DOM Elements
const playPauseBtn = document.getElementById('play-pause-btn');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const volumeBar = document.getElementById('volume-bar');
const volumeIcon = document.getElementById('volume-icon');
const currentTitle = document.getElementById('current-title');
const currentArtist = document.getElementById('current-artist');
const currentCover = document.getElementById('current-cover');
const songListEl = document.getElementById('song-list');

// Initialize App
function init() {
    renderSongCards();
    updatePlayerInfo();
    
    // Default volume
    audio.volume = volumeBar.value / 100;
}

// Render Song Cards in Main Content
function renderSongCards() {
    songListEl.innerHTML = '';
    songs.forEach((song, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        if (index === currentSongIndex) {
            card.classList.add('playing');
        }
        
        card.innerHTML = `
            <img src="${song.cover}" class="card-img" alt="${song.title}">
            <p class="card-title">${song.title}</p>
            <p class="card-info">${song.artist}</p>
            <div class="play-btn">
                <i class="fa-solid fa-${index === currentSongIndex && isPlaying ? 'pause' : 'play'}"></i>
            </div>
        `;
        
        card.addEventListener('click', () => {
            if (currentSongIndex === index) {
                togglePlay();
            } else {
                loadSong(index);
                playSong();
            }
        });
        
        songListEl.appendChild(card);
    });
}

// Update Player Info
function updatePlayerInfo() {
    const song = songs[currentSongIndex];
    currentTitle.textContent = song.title;
    currentArtist.textContent = song.artist;
    currentCover.src = song.cover;
    renderSongCards(); // Re-render to update the playing state on cards
}

// Load a specific song
function loadSong(index) {
    currentSongIndex = index;
    audio.src = songs[currentSongIndex].url;
    updatePlayerInfo();
}

// Play/Pause Toggle
function togglePlay() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

function playSong() {
    isPlaying = true;
    playPauseBtn.classList.remove('fa-circle-play');
    playPauseBtn.classList.add('fa-circle-pause');
    audio.play();
    renderSongCards(); // Update card play icons
}

function pauseSong() {
    isPlaying = false;
    playPauseBtn.classList.remove('fa-circle-pause');
    playPauseBtn.classList.add('fa-circle-play');
    audio.pause();
    renderSongCards(); // Update card play icons
}

// Next/Prev functions
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    if (isPlaying) playSong();
}

function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    if (isPlaying) playSong();
}

// Format time (seconds to MM:SS)
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

// Event Listeners

playPauseBtn.addEventListener('click', togglePlay);
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

// Update progress bar as song plays
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progressBar.value = progressPercent;
        currentTimeEl.textContent = formatTime(audio.currentTime);
        
        // Update background color for the slider fill
        progressBar.style.background = `linear-gradient(to right, #1db954 ${progressPercent}%, #4d4d4d ${progressPercent}%)`;
    }
});

// Set total duration when metadata loads
audio.addEventListener('loadedmetadata', () => {
    totalTimeEl.textContent = formatTime(audio.duration);
});

// Auto-play next song when current finishes
audio.addEventListener('ended', nextSong);

// Seek functionality
progressBar.addEventListener('input', (e) => {
    const seekTime = (e.target.value / 100) * audio.duration;
    audio.currentTime = seekTime;
    
    // Update visual fill immediately while dragging
    progressBar.style.background = `linear-gradient(to right, #1db954 ${e.target.value}%, #4d4d4d ${e.target.value}%)`;
});

// Volume control
volumeBar.addEventListener('input', (e) => {
    audio.volume = e.target.value / 100;
    
    // Update volume icon based on level
    if (audio.volume === 0) {
        volumeIcon.className = 'fa-solid fa-volume-xmark';
    } else if (audio.volume < 0.5) {
        volumeIcon.className = 'fa-solid fa-volume-low';
    } else {
        volumeIcon.className = 'fa-solid fa-volume-high';
    }
    
    // Visual fill for volume bar
    volumeBar.style.background = `linear-gradient(to right, #1db954 ${e.target.value}%, #4d4d4d ${e.target.value}%)`;
});

// Init
init();
