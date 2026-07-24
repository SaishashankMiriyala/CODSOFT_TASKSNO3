

// Songs List

const songs = [

    {
        title: "Inthandham",
        artist: "S. P. Charan",
        src: "music/song1.mp3",
        cover: "images/cover1.jpg"
    },

    {
        title: "Samajavaragamana",
        artist: "Sid Sriram",
        src: "music/song2.mp3",
        cover: "images/cover2.jpg"
    },

    {
        title: "Butta Bomma",
        artist: "Armaan Malik",
        src: "music/song3.mp3",
        cover: "images/cover3.jpg"
    },

    {
        title: "Srivalli",
        artist: "Sid Sriram",
        src: "music/song4.mp3",
        cover: "images/cover4.jpg"
    },

    {
        title: "Nee Kannu Neeli Samudram",
        artist: "Javed Ali",
        src: "music/song5.mp3",
        cover: "images/cover5.jpg"
    }

];

// ===========================
// HTML ELEMENTS
// ===========================

const audio = document.getElementById("audio");

const title = document.getElementById("title");

const artist = document.getElementById("artist");

const cover = document.getElementById("cover");

const playBtn = document.getElementById("play");

const nextBtn = document.getElementById("next");

const previousBtn = document.getElementById("previous");

const playlist = document.querySelectorAll(".song");

// ===========================
// VARIABLES
// ===========================

let currentSong = 0;

let isPlaying = false;

// ===========================
// LOAD SONG
// ===========================

function loadSong(index){

    title.innerHTML = songs[index].title;

    artist.innerHTML = songs[index].artist;

    cover.src = songs[index].cover;

    audio.src = songs[index].src;

    playlist.forEach(function(song){

        song.classList.remove("active");

    });

    playlist[index].classList.add("active");

}

// ===========================
// PLAY SONG
// ===========================

function playSong(){

    audio.play();

    isPlaying = true;

    playBtn.innerHTML =
    '<i class="fa-solid fa-pause"></i>';

    cover.classList.add("rotate");

}

// ===========================
// PAUSE SONG
// ===========================

function pauseSong(){

    audio.pause();

    isPlaying = false;

    playBtn.innerHTML =
    '<i class="fa-solid fa-play"></i>';

    cover.classList.remove("rotate");

}

// ===========================
// PLAY / PAUSE BUTTON
// ===========================

playBtn.addEventListener("click",function(){

    if(isPlaying){

        pauseSong();

    }

    else{

        playSong();

    }

});

// ===========================
// LOAD FIRST SONG
// ===========================

loadSong(currentSong);
// ===========================
// NEXT SONG
// ===========================

function nextSong(){

    currentSong++;

    if(currentSong >= songs.length){

        currentSong = 0;

    }

    loadSong(currentSong);

    playSong();

}

// ===========================
// PREVIOUS SONG
// ===========================

function previousSong(){

    currentSong--;

    if(currentSong < 0){

        currentSong = songs.length - 1;

    }

    loadSong(currentSong);

    playSong();

}

// ===========================
// BUTTON EVENTS
// ===========================

nextBtn.addEventListener("click",function(){

    nextSong();

});

previousBtn.addEventListener("click",function(){

    previousSong();

});

// ===========================
// PLAY SONG FROM PLAYLIST
// ===========================

playlist.forEach(function(item,index){

    item.addEventListener("click",function(){

        currentSong = index;

        loadSong(currentSong);

        playSong();

    });

});

// ===========================
// PROGRESS BAR
// ===========================

const progress = document.getElementById("progress");

const currentTime = document.getElementById("currentTime");

const duration = document.getElementById("duration");

// Update Progress

audio.addEventListener("timeupdate",function(){

    if(audio.duration){

        let percent =
        (audio.currentTime / audio.duration) * 100;

        progress.value = percent;

        let currentMinutes =
        Math.floor(audio.currentTime / 60);

        let currentSeconds =
        Math.floor(audio.currentTime % 60);

        if(currentSeconds < 10){

            currentSeconds = "0" + currentSeconds;

        }

        currentTime.innerHTML =
        currentMinutes + ":" + currentSeconds;

        let totalMinutes =
        Math.floor(audio.duration / 60);

        let totalSeconds =
        Math.floor(audio.duration % 60);

        if(totalSeconds < 10){

            totalSeconds = "0" + totalSeconds;

        }

        duration.innerHTML =
        totalMinutes + ":" + totalSeconds;

    }

});

// ===========================
// SEEK
// ===========================

progress.addEventListener("input",function(){

    if(audio.duration){

        audio.currentTime =
        (progress.value / 100) * audio.duration;

    }

});
// ===========================
// VOLUME CONTROL
// ===========================

const volume = document.getElementById("volume");
const muteBtn = document.getElementById("mute");
const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");

let isMuted = false;
let shuffleMode = false;
let repeatMode = false;

// Default Volume
audio.volume = 1;

// ---------------------------
// Change Volume
// ---------------------------

volume.addEventListener("input", function () {

    audio.volume = volume.value / 100;

    if (audio.volume == 0) {

        muteBtn.innerHTML =
        '<i class="fa-solid fa-volume-xmark"></i>';

        isMuted = true;

    }

    else {

        muteBtn.innerHTML =
        '<i class="fa-solid fa-volume-high"></i>';

        isMuted = false;

    }

});

// ---------------------------
// Mute / Unmute
// ---------------------------

muteBtn.addEventListener("click", function () {

    if (isMuted) {

        audio.muted = false;

        muteBtn.innerHTML =
        '<i class="fa-solid fa-volume-high"></i>';

        volume.value = audio.volume * 100;

        isMuted = false;

    }

    else {

        audio.muted = true;

        muteBtn.innerHTML =
        '<i class="fa-solid fa-volume-xmark"></i>';

        volume.value = 0;

        isMuted = true;

    }

});

// ===========================
// SHUFFLE
// ===========================

shuffleBtn.addEventListener("click", function () {

    shuffleMode = !shuffleMode;

    if (shuffleMode) {

        shuffleBtn.style.background = "#16a34a";

    }

    else {

        shuffleBtn.style.background = "#2563eb";

    }

});

// ===========================
// REPEAT
// ===========================

repeatBtn.addEventListener("click", function () {

    repeatMode = !repeatMode;

    if (repeatMode) {

        repeatBtn.style.background = "#16a34a";

    }

    else {

        repeatBtn.style.background = "#2563eb";

    }

});

// ===========================
// AUTO PLAY NEXT SONG
// ===========================

audio.addEventListener("ended", function () {

    if (repeatMode) {

        playSong();

        return;

    }

    if (shuffleMode) {

        currentSong = Math.floor(Math.random() * songs.length);

        loadSong(currentSong);

        playSong();

        return;

    }

    nextSong();

});
// ===========================
// PART 3D
// FAVORITES + LOCAL STORAGE
// ===========================

// Create Favorite Button

const favoriteBtn = document.createElement("button");

favoriteBtn.id = "favorite";

favoriteBtn.innerHTML =
'<i class="fa-regular fa-heart"></i>';

document.querySelector(".controls").appendChild(favoriteBtn);

// ---------------------------
// Local Storage
// ---------------------------

let favoriteSongs =
JSON.parse(localStorage.getItem("favoriteSongs")) || [];

// ---------------------------
// Update Favorite Icon
// ---------------------------

function updateFavoriteIcon(){

    if(favoriteSongs.includes(currentSong)){

        favoriteBtn.innerHTML =
        '<i class="fa-solid fa-heart"></i>';

        favoriteBtn.style.background="#dc2626";

    }

    else{

        favoriteBtn.innerHTML =
        '<i class="fa-regular fa-heart"></i>';

        favoriteBtn.style.background="#2563eb";

    }

}

// ---------------------------
// Favorite Button Click
// ---------------------------

favoriteBtn.addEventListener("click",function(){

    if(favoriteSongs.includes(currentSong)){

        favoriteSongs =
        favoriteSongs.filter(function(index){

            return index !== currentSong;

        });

    }

    else{

        favoriteSongs.push(currentSong);

    }

    localStorage.setItem(
        "favoriteSongs",
        JSON.stringify(favoriteSongs)
    );

    updateFavoriteIcon();

});

// ---------------------------
// Update Favorite
// Whenever Song Changes
// ---------------------------

const oldLoadSong = loadSong;

loadSong = function(index){

    oldLoadSong(index);

    updateFavoriteIcon();

};

// Reload Current Song

loadSong(currentSong);

// ===========================
// Keyboard Shortcuts
// ===========================

document.addEventListener("keydown",function(e){

    if(e.code==="Space"){

        e.preventDefault();

        if(isPlaying){

            pauseSong();

        }

        else{

            playSong();

        }

    }

    if(e.code==="ArrowRight"){

        nextSong();

    }

    if(e.code==="ArrowLeft"){

        previousSong();

    }

});

// ===========================
// Window Load
// ===========================

window.onload=function(){

    loadSong(currentSong);

    updateFavoriteIcon();

};

// ===========================
// END OF PROJECT
// ===========================