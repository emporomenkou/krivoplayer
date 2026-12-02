const tracks = [
    {
        title: "Втюрилась",
        artist: "Дора",
        src: "music/Дора - Втюрилась.mp3",
        cover: "covers/dora.png", // Если картинок нет, сработает заглушка
        lyrics: "Привет, но ты проходишь мимо,\nЯ спрятала улыбку.\nНеважно, чтобы ты узнал,\nСекрет лови мой каждый импульс...\n\nЯ просто в тебя втюрилась, втрескалась, вкрашилась,\nПотеряла голову, врезалась, вляпалась!"
    },
    {
        title: "Я люблю тебя, Сергей",
        artist: "Краски",
        src: "music/Краски - Я Люблю Тебя Сергей.mp3",
        cover: "covers/kraski.png",
        lyrics: "Всё, что хочешь, всё, что хочешь, милый мой,\nМы сегодня здесь останемся с тобой.\nИ на свете нет любви моей сильней,\nВсё, что хочешь, я люблю тебя, Сергей!"
    },
    {
        title: "Белый 500",
        artist: "Нурминский",
        src: "music/Нурминский - Белый 500.mp3",
        cover: "covers/nurminsky.png",
        lyrics: "Вези меня, белый пятисотый,\nВпереди нас ждут крутые повороты.\nЧёрная полоса отныне будет взлётной,\nВези меня, белый пятисотый..."
    },
    {
        title: "Он чужой",
        artist: "Гости из будущего",
        src: "music/Гости Из Будущего - Он Чужой.mp3",
        cover: "covers/gosti.png",
        lyrics: "Больше не будет этих глаз,\nЯ растворялась в них, предавая саму себя...\nОн чужой, он чужой, он плохой,\nНичего не говори, ведь он унёс моё сердце с собой."
    },
    {
        title: "Династия",
        artist: "VILLIAN & madk1d",
        src: "music/VILLIAN & madk1d - Династия.mp3",
        cover: "covers/dinastiya.png",
        lyrics: "Династия!\nЯ первый миллион, я первый чемпион,\nИ мне стянуло кожу ртом.\nКонцерты из Москвы, мы пишем это на Samson..."
    }
];

const listBlock = document.getElementById('list-block');
const playerBlock = document.getElementById('player-block');
const playlistItems = document.querySelectorAll('#playlist li');
const backBtn = document.getElementById('back-btn');

const audio = document.getElementById('audio');
const coverEl = document.getElementById('cover');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');

const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');

const playBtn = document.getElementById('play');
const pauseBtn = document.getElementById('pause');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const shuffleBtn = document.getElementById('shuffle');
const volumeSlider = document.getElementById('volume');

const lyricsBtn = document.getElementById('lyrics-btn');
const lyricsBox = document.getElementById('lyrics-box');
const downloadBtn = document.getElementById('download-btn');

let currentIndex = 0;
let isShuffle = false;

// Если файл обложки не найден, ставим заглушку
coverEl.onerror = () => {
    coverEl.src = "https://placeholder.com";
};

// Переход из 1-го блока во 2-й при клике на трек
playlistItems.forEach((item) => {
    item.addEventListener('click', () => {
        const index = Number(item.getAttribute('data-index'));
        loadTrack(index);
        listBlock.classList.add('hidden');
        playerBlock.classList.remove('hidden');
        audio.play();
    });
});

// Возврат к списку треков
backBtn.addEventListener('click', () => {
    playerBlock.classList.add('hidden');
    listBlock.classList.remove('hidden');
});

function loadTrack(index) {
    currentIndex = index;
    const track = tracks[index];

    audio.src = track.src;
    coverEl.src = track.cover;
    titleEl.textContent = track.title;
    artistEl.textContent = track.artist;
    lyricsBox.textContent = track.lyrics;

    downloadBtn.href = track.src;
    downloadBtn.setAttribute('download', `${track.artist} - ${track.title}.mp3`);
}

// Управление воспроизведением
playBtn.addEventListener('click', () => audio.play());
pauseBtn.addEventListener('click', () => audio.pause());

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + tracks.length) % tracks.length;
    loadTrack(currentIndex);
    audio.play();
});

function nextTrack() {
    if (isShuffle) {
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * tracks.length);
        } while (randomIndex === currentIndex && tracks.length > 1);
        currentIndex = randomIndex;
    } else {
        currentIndex = (currentIndex + 1) % tracks.length;
    }
    loadTrack(currentIndex);
    audio.play();
}

nextBtn.addEventListener('click', nextTrack);
audio.addEventListener('ended', nextTrack);

// Перемешивание
shuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active-shuffle', isShuffle);
});

// Громкость
volumeSlider.addEventListener('input', () => {
    audio.volume = volumeSlider.value;
});

// Перемотка и время
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        progress.value = (audio.currentTime / audio.duration) * 100;
        currentTimeEl.textContent = formatTime(audio.currentTime);
        durationEl.textContent = formatTime(audio.duration);
    }
});

progress.addEventListener('input', () => {
    if (audio.duration) {
        audio.currentTime = (progress.value / 100) * audio.duration;
    }
});

// Текст песни
lyricsBtn.addEventListener('click', () => {
    lyricsBox.classList.toggle('hidden');
});

function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
}

