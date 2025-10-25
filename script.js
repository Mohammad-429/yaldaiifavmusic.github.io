// ساده و قابل فهم برای تازه‌کاران
const audio = document.getElementById('audio');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const restartBtn = document.getElementById('restartBtn');
const seek = document.getElementById('seek');
const currentTimeEl = document.getElementById('current');
const durationEl = document.getElementById('duration');
const autoplayNotice = document.getElementById('autoplayNotice');

function formatTime(s){
  if (isNaN(s)) return "0:00";
  const m = Math.floor(s/60);
  const sec = Math.floor(s%60).toString().padStart(2,'0');
  return `${m}:${sec}`;
}

audio.addEventListener('loadedmetadata', () => {
  durationEl.textContent = formatTime(audio.duration);
  seek.max = audio.duration;
});

audio.addEventListener('timeupdate', () => {
  seek.value = audio.currentTime;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

playBtn.addEventListener('click', async () => {
  try {
    await audio.play();
    playBtn.style.display = 'none';
    pauseBtn.style.display = 'inline-block';
    autoplayNotice.style.display = 'none';
  } catch (err) {
    // autoplay blocked — نشان بده که کاربر باید کلیک کند
    autoplayNotice.style.display = 'block';
    console.warn('play failed:', err);
  }
});

pauseBtn.addEventListener('click', () => {
  audio.pause();
  pauseBtn.style.display = 'none';
  playBtn.style.display = 'inline-block';
});

restartBtn.addEventListener('click', () => {
  audio.currentTime = 0;
  if (audio.paused) {
    // سعی کن پخش کند
    audio.play().then(()=>{ playBtn.style.display='none'; pauseBtn.style.display='inline-block'; }).catch(()=>{ autoplayNotice.style.display='block'; });
  }
});

seek.addEventListener('input', () => {
  audio.currentTime = seek.value;
});

audio.addEventListener('ended', () => {
  pauseBtn.style.display='none';
  playBtn.style.display='inline-block';
});