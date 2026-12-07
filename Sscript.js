const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const coverImg = document.getElementById("cover");
const loopBtn = document.getElementById("loop");
const songListDiv = document.getElementById("songList");


const songs = [
{
  name: "Kaali_Company.mp3",
  title: "Kaali Company",
  artist: "Artist: Unknown",
  cover: "covers/Kaali_Company.jpg"
},
{
  name: "Hanumankind_-_Run_It_Up.mp3",
  title: "Hanumankind - Run It Up",
  artist: "Artist: Unknown",
  cover: "covers/Hanumankind_-_Run_It_Up.jpg"
},
{
  name: "Lil_Nas_X_X_Michael_Jackson_-_Industry_Beat.mp3",
  title: "Lil Nas X X Michael Jackson - Industry Beat",
  artist: "Artist: Unknown",
  cover: "covers/Lil_Nas_X_X_Michael_Jackson_-_Industry_Beat.jpg"
},
{
  name: "Lift_Teri_Bandh_Hai.mp3",
  title: "Lift Teri Bandh Hai",
  artist: "Artist: Unknown",
  cover: "covers/Lift_Teri_Bandh_Hai.jpg"
},
{
  name: "Afghan_Jalebi_(Ya_Baba).mp3",
  title: "Afghan Jalebi (Ya Baba)",
  artist: "Artist: Unknown",
  cover: "covers/Afghan_Jalebi_(Ya_Baba).jpg"
},
{
  name: "Hai_Jhumka_Wali_Por.mp3",
  title: "Hai Jhumka Wali Por",
  artist: "Artist: Unknown",
  cover: "covers/Hai_Jhumka_Wali_Por.jpg"
},
{
  name: "Yaari_-_Masoom_Sharma.mp3",
  title: "Yaari - Masoom Sharma",
  artist: "Artist: Unknown",
  cover: "covers/Yaari_-_Masoom_Sharma.jpg"
},
{
  name: "Shubh_-_Dior.mp3",
  title: "Shubh - Dior",
  artist: "Artist: Unknown",
  cover: "covers/Shubh_-_Dior.jpg"
},
{
  name: "Gal_Sun_Lyrics_-_Sabat_Batin_ft._Rackstar_|_@VibePillMusic.mp3",
  title: "Gal Sun Lyrics - Sabat Batin ft. Rackstar | @VibePillMusic",
  artist: "Artist: Unknown",
  cover: "covers/Gal_Sun_Lyrics_-_Sabat_Batin_ft._Rackstar_|_@VibePillMusic.jpg"
},
{
  name: "Radha_Gori_Gori.mp3",
  title: "Radha Gori Gori",
  artist: "Artist: Unknown",
  cover: "covers/Radha_Gori_Gori.jpg"
},
{
  name: "om_namo.mp3",
  title: "Om Namo Bhagavate Vasudevaya Lyrical Video - Hindi | Hombale Films | Kleem Productions | Sam CS",
  artist: "Artist: Unknown",
  cover: "covers/om_namo.webp"
},
{
  name: "om_namo_108.mp3",
  title: "Om Namo 108",
  artist: "Artist: Unknown",
  cover: "covers/om_namo_108.webp"
},
{
  name: "I_REALLY_DO(MUSIC_VIDEO).mp3",
  title: "I REALLY DO(MUSIC VIDEO)",
  artist: "Artist: Unknown",
  cover: "covers/I_REALLY_DO(MUSIC_VIDEO).jpg"
},
{
  name: "Chandi_O_Meri_Chandi.mp3",
  title: "Chandi O Meri Chandi",
  artist: "Artist: Unknown",
  cover: "covers/Chandi_O_Meri_Chandi.jpg"
},
{
  name: "Don't_Be_shy_Again_-_Bala.mp3",
  title: "Don't Be shy Again - Bala",
  artist: "Artist: Unknown",
  cover: "covers/Don't_Be_shy_Again_-_Bala.jpg"
},
{
  name: "Afgan_Jalebi_Song.mp3",
  title: "Afgan Jalebi Song",
  artist: "Artist: Unknown",
  cover: "covers/Afgan_Jalebi_Song.jpg"
},
{
  name: "Hawa_Hawa_Song_|_Dhurandhar.mp3",
  title: "Hawa Hawa Song | Dhurandhar",
  artist: "Artist: Unknown",
  cover: "covers/Hawa_Hawa_Song_|_Dhurandhar.jpg"
},
{
  name: "I_Will_Survive_-_Gloria_Gaynor.mp3",
  title: "I Will Survive - Gloria Gaynor",
  artist: "Artist: Unknown",
  cover: "covers/I_Will_Survive_-_Gloria_Gaynor.jpg"
},
{
  name: "Gana_jab_dj_pe_baji.mp3",
  title: "Gana jab dj pe baji",
  artist: "Artist: Unknown",
  cover: "covers/Gana_jab_dj_pe_baji.jpg"
},
{
  name: "best_mashup.mp3",
  title: "Best Mashup",
  artist: "Artist: Unknown",
  cover: "covers/best_mashup.webp"
},
{
  name: "Fakira_-_Lyrical.mp3",
  title: "Fakira - Lyrical",
  artist: "Artist: Unknown",
  cover: "covers/Fakira_-_Lyrical.jpg"
},
{
  name: "Oh_Mama!_Tetema.mp3",
  title: "Oh Mama! Tetema",
  artist: "Artist: Unknown",
  cover: "covers/Oh_Mama!_Tetema.jpg"
},
{
  name: "Ghana_Kasoota.mp3",
  title: "Ghana Kasoota",
  artist: "Artist: Unknown",
  cover: "covers/Ghana_Kasoota.jpg"
},
{
  name: "Ishq_Jalakar_-_Karvaan.mp3",
  title: "Ishq Jalakar - Karvaan",
  artist: "Artist: Unknown",
  cover: "covers/Ishq_Jalakar_-_Karvaan.jpg"
},
{
  name: "Block_-_Dhanda_Nyoliwala_(Music_Video).mp3",
  title: "Block - Dhanda Nyoliwala (Music Video)",
  artist: "Artist: Unknown",
  cover: "covers/Block_-_Dhanda_Nyoliwala_(Music_Video).jpg"
},
{
  name: "Bargad_Arpit_Bala.mp3",
  title: "Bargad Arpit Bala",
  artist: "Artist: Unknown",
  cover: "covers/Bargad_Arpit_Bala.jpg"
},
{
  name: "Confess_Your_Love_Funk.mp3",
  title: "Confess Your Love Funk",
  artist: "Artist: Unknown",
  cover: "covers/Confess_Your_Love_Funk.jpg"
},
{
  name: "Apun_Jaisa_Topori_Full_Song.mp3",
  title: "Apun Jaisa Topori Full Song",
  artist: "Artist: Unknown",
  cover: "covers/Apun_Jaisa_Topori_Full_Song.jpg"
},
{
  name: "Dhurandhar_-_Title_Track_(Punjabi_Lyrics_+Translation)_|_Ranveer_Singh_Ft.Hanumankind.mp3",
  title: "Dhurandhar - Title Track (Punjabi Lyrics +Translation) | Ranveer Singh Ft.Hanumankind",
  artist: "Artist: Unknown",
  cover: "covers/Dhurandhar_-_Title_Track_(Punjabi_Lyrics_+Translation)_|_Ranveer_Singh_Ft.Hanumankind.jpg"
},
{
  name: "Monica_-_COOLIE.mp3",
  title: "Monica - COOLIE",
  artist: "Artist: Unknown",
  cover: "covers/Monica_-_COOLIE.jpg"
},
{
  name: "Shopping_List_|_Yo_Yo_Honey_Singh.mp3",
  title: "Shopping List | Yo Yo Honey Singh",
  artist: "Artist: Unknown",
  cover: "covers/Shopping_List_|_Yo_Yo_Honey_Singh.jpg"
},
{
  name: "YEAR-END_MEGAMIX_2024_|_4K_NIKHIL_MUSIQ_|.mp3",
  title: "YEAR-END MEGAMIX 2024 | 4K NIKHIL MUSIQ |",
  artist: "Artist: Unknown",
  cover: "covers/YEAR-END_MEGAMIX_2024_|_4K_NIKHIL_MUSIQ_|.jpg"
},
{
  name: "Odimaga_Lyrics_|_Aavesham_|Fahad_fazil_|_Sushin_shyam.mp3",
  title: "Odimaga Lyrics | Aavesham |Fahad fazil | Sushin shyam",
  artist: "Artist: Unknown",
  cover: "covers/Odimaga_Lyrics_|_Aavesham_|Fahad_fazil_|_Sushin_shyam.jpg"
},
{
  name: "Raftaar,_Rashmeet_Kaur_-_Ghana_Kasoota_(Lyrics).mp3",
  title: "Raftaar, Rashmeet Kaur - Ghana Kasoota (Lyrics)",
  artist: "Artist: Unknown",
  cover: "covers/Raftaar,_Rashmeet_Kaur_-_Ghana_Kasoota_(Lyrics).jpg"
},
{
  name: "PYASA_PUNJABI.mp3",
  title: "PYASA PUNJABI",
  artist: "Artist: Unknown",
  cover: "covers/PYASA_PUNJABI.jpg"
},
{
  name: "TAK_TAK_DEKHO_NAACHRO_SANWARIYA_|_SAWARIYA_|_EKO_DASO_SUNDARI_SUNDARI.mp3",
  title: "TAK TAK DEKHO NAACHRO SANWARIYA | SAWARIYA | EKO DASO SUNDARI SUNDARI",
  artist: "Artist: Unknown",
  cover: "covers/TAK_TAK_DEKHO_NAACHRO_SANWARIYA_|_SAWARIYA_|_EKO_DASO_SUNDARI_SUNDARI.jpg"
},
{
  name: "Teeje_Week_(Full_Song).mp3",
  title: "Teeje Week (Full Song)",
  artist: "Artist: Unknown",
  cover: "covers/Teeje_Week_(Full_Song).jpg"
},
{
  name: "MAFIA_-_BHARTIYA_RADIO.mp3",
  title: "MAFIA - BHARTIYA RADIO",
  artist: "Artist: Unknown",
  cover: "covers/MAFIA_-_BHARTIYA_RADIO.jpg"
},
{
  name: "Sad_Gaana_(Animated_Video).mp3",
  title: "Sad Gaana (Animated Video)",
  artist: "Artist: Unknown",
  cover: "covers/Sad_Gaana_(Animated_Video).jpg"
},
{
  name: "Chatak.mp3",
  title: "Chatak",
  artist: "Artist: Unknown",
  cover: "covers/Chatak.jpg"
},
  {
    name: "DHAGALA LAGLI KALA.mp3",
    title: "DHAGALA LAGLI KALA😂",
    artist: "Artist: Naam nai pata",
    cover: "covers/dhagala.jpg"
  },
  {
    name: "RANU BOMBAI KI RANU.mp3",
    title: "Ranu Bombai Ki Rani",
    artist: "Artist: Iska bhi nai pata🤣",
    cover: "covers/ranu.jpg"
  },
  {
    name: "Tu Cheez Badi Hai.mp3",
    title: "Tu Cheez Badi Hai Mast Mast",
    artist: "Artist: Iska bhi nai pata🤣",
    cover: "covers/tu cheez.jpg"
  },
  {
    name: "feeling_good.mp3",
    title: "Michael Bublé - Feeling Good",
    artist: "Artist: Michael Bublé",
    cover: "covers/feeling_good.jpg"
  },
  {
    name: "new-mashup.mp3",
    title: "INDIANA Mashup",
    artist: "Artist: DJ INDIANA",
    cover: "covers/mashup.jpg"
  },
  {
    name: "mashup.mp3",
    title: "Bollywood Mashup Songs",
    artist: "Artist: DJ RAV UK",
    cover: "covers/mashup.jpg"
  },
  {
    name: "dmashup.mp3",
    title: "Bollywood Mashup 2",
    artist: "Artist: DJ INDIANA",
    cover: "covers/mashup.jpg"
  },
  {
    name: "mashup_3.mp3",
    title: "Mashup 3",
    artist: "Artist: Farooq",
    cover: "covers/mashup_3.jpg"
  },
  {
    name: "lovemashup.mp3",
    title: "Bollywood Love Mashup",
    artist: "Artist: T-Series",
    cover: "covers/lovemashup.jpg"
  },
  {
    name: "fav.mp3",
    title: "Bollywood Mashup Fav",
    artist: "Artist: DJ INDIANA",
    cover: "covers/mashup.jpg"
  },
  {
    name: "mashup5.mp3",
    title: "Bollywood Mashup 5",
    artist: "Artist: DJ INDIANA",
    cover: "covers/mashup.jpg"
  },
  {
    name: "mashup_6.mp3",
    title: "Bollywood Mashup 6",
    artist: "Artist: DJ INDIANA",
    cover: "covers/mashup.jpg"
  },
  {
    name: "itsmagic.mp3",
    title: "It's Magic",
    artist: "Artist: DJ INDIANA",
    cover: "covers/mashup.jpg"
  },
  {
    name: "beggin.mp3",
    title: "Beggin",
    artist: "Artist: Måneskin",
    cover: "covers/beggin.jpg"
  },
  {
    name: "sapphire.mp3",
    title: "Sapphire",
    artist: "Artist: Ed Sheeran",
    cover: "covers/sapphire.jpg"
  },
  {
    name: "fairytale.mp3",
    title: "Fairytale",
    artist: "Artist: Alexander Rybak",
    cover: "covers/fairytale.jpg"
  },
  {
    name: "cheri_cheri_lady.mp3",
    title: "Cheri Cheri Lady",
    artist: "Artist: Modern Talking",
    cover: "covers/cheri_cheri_lady.webp"
  },
  {
    name: "senorita.mp3",
    title: "SEÑORITA",
    artist: "Artist: Shawn Mendes, Camila Cabello",
    cover: "covers/senorita.webp"
  },
  {
    name: "neutral.mp3",
    title: "Imagine Dragons - Natural",
    artist: "Artist: Imagine Dragons",
    cover: "covers/neutral.webp"
  },
{
  name: "Lucke_-_Paramavatar.mp3",
  title: "Lucke - Paramavatar",
  artist: "Artist: Unknown",
  cover: "covers/Lucke_-_Paramavatar.jpg"
},
{
  name: "Kishan_Soni_-_Mahabharat_Song_(Krishna_Arjuna_Rap_Song).mp3",
  title: "Kishan Soni - Mahabharat Song (Krishna Arjuna Rap Song)",
  artist: "Artist: Unknown",
  cover: "covers/Kishan_Soni_-_Mahabharat_Song_(Krishna_Arjuna_Rap_Song).jpg"
},
{
  name: "Shlovij_-_Main_He_Wo_Krishna.mp3",
  title: "Shlovij - Main He Wo Krishna",
  artist: "Artist: Unknown",
  cover: "covers/Shlovij_-_Main_He_Wo_Krishna.jpg"
},
{
  name: "Raanjha_-_Lakshman_Parshuram.mp3",
  title: "Raanjha - Lakshman Parshuram",
  artist: "Artist: Unknown",
  cover: "covers/Raanjha_-_Lakshman_Parshuram.jpg"
},
{
  name: "Mahaveer_Hanumaan_-_Ranjha.mp3",
  title: "Mahaveer Hanumaan - Ranjha",
  artist: "Artist: Unknown",
  cover: "covers/Mahaveer_Hanumaan_-_Ranjha.jpg"
},
{
  name: "Raanjha_-_Mahavatar_Narsingh.mp3",
  title: "Raanjha - Mahavatar Narsingh",
  artist: "Artist: Unknown",
  cover: "covers/Raanjha_-_Mahavatar_Narsingh.jpg"
},
{
  name: "Lucke_-_Duvidha.mp3",
  title: "Lucke - Duvidha",
  artist: "Artist: Unknown",
  cover: "covers/Lucke_-_Duvidha.jpg"
},
{
  name: "bali.mp3",
  title: "Raanjha - Bali",
  artist: "Artist: Unknown",
  cover: "covers/bali.webp"
},
{
  name: "Narci_-_Angad_Lalkaar.mp3",
  title: "Narci - Angad Lalkaar",
  artist: "Artist: Unknown",
  cover: "covers/Narci_-_Angad_Lalkaar.jpg"
},
{
  name: "Raanjha_-_Arjun.mp3",
  title: "Raanjha - Arjun",
  artist: "Artist: Unknown",
  cover: "covers/Raanjha_-_Arjun.jpg"
},
{
  name: "Red_Sky_Records_-_Wahi_Karn_Hu_Mai.mp3",
  title: "Red Sky Records - Wahi Karn Hu Mai",
  artist: "Artist: Unknown",
  cover: "covers/Red_Sky_Records_-_Wahi_Karn_Hu_Mai.jpg"
}
];

let songIndex = 1;
let isLooping = false;

function highlightActiveSong() {
  document.querySelectorAll(".song-item").forEach((el, idx) => {
    el.classList.toggle("active", idx === songIndex);
  });
}


function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = "songs/" + song.name;
  coverImg.src = song.cover;
  resetProgress();
  highlightActiveSong();
}

function resetProgress() {
  progress.value = 0;
}

loadSong(songs[songIndex]);

playBtn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "⏸️";
  } else {
    audio.pause();
    playBtn.textContent = "▶️";
  }
});

nextBtn.addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  audio.play();
  playBtn.textContent = "⏸️";
});

prevBtn.addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  audio.play();
  playBtn.textContent = "⏸️";
});

//progress bar update while playing song
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progress.value = (audio.currentTime / audio.duration) * 100;
  }
});

//functionality
progress.addEventListener("input", () => {
  if (audio.duration) {
    audio.currentTime = (progress.value * audio.duration) / 100;
  }
});

audio.addEventListener("ended", () => {
  if (!isLooping) {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    audio.play();
  }
});

loopBtn.addEventListener("click", () => {
  isLooping = !isLooping;
  audio.loop = isLooping;

  // Update button text
  loopBtn.textContent = isLooping ? "🔁 Loop On" : "🔁 Loop Off";
});

songs.forEach((song, index) => {
  const item = document.createElement("div");
  item.classList.add("song-item");
  item.innerHTML = `
    <img src="${song.cover}" alt="cover">
    <div class="song-info">
      <strong>${song.title}</strong><br>
      <small>${song.artist}</small>
    </div>
  `;
  item.addEventListener("click", () => {
    songIndex = index;
    loadSong(songs[songIndex]);
    audio.play();
    playBtn.textContent = "⏸️";
  });
  songListDiv.appendChild(item);
});

highlightActiveSong();