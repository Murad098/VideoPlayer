// Select elements
const container = document.querySelector(".container"),
      mainVideo = container.querySelector("video"),
      videoTimeline = container.querySelector(".video-timeline"),
      progressBar = container.querySelector(".progress-bar"),
      volumeBtn = container.querySelector(".volume i"),
      volumeSlider = container.querySelector(".left input"),
      currentVidTime = container.querySelector(".current-time"),
      videoDuration = container.querySelector(".video-duration"),
      skipBackward = container.querySelector(".skip-backward"),
      skipForward = container.querySelector(".skip-forward"),
      playPauseBtn = container.querySelector(".play-pause i"),
      speedBtn = container.querySelector(".playback-speed"),
      speedOptions = container.querySelector(".speed-options"),
      fullscreenBtn = container.querySelector(".fullscreen i");

let timer;

// Hide controls after timeout
const hideControls = () => {
  if (mainVideo.paused) return;
  timer = setTimeout(() => {
    container.classList.remove("show-controls");
  }, 2000);
};

container.addEventListener("mousemove", () => {
  container.classList.add("show-controls");
  clearTimeout(timer);
  hideControls();
});
hideControls();

// Format time
const formatTime = time => {
  let seconds = Math.floor(time % 60),
      minutes = Math.floor(time / 60) % 60,
      hours = Math.floor(time / 3600);

  seconds = seconds < 10 ? `0${seconds}` : seconds;
  minutes = minutes < 10 ? `0${minutes}` : minutes;
  hours = hours < 10 ? `0${hours}` : hours;

  return hours > 0 ? `${hours}:${minutes}:${seconds}` : `${minutes}:${seconds}`;
};

// Load video duration
mainVideo.addEventListener("loadedmetadata", () => {
  videoDuration.innerText = formatTime(mainVideo.duration);
});

// Update progress bar
mainVideo.addEventListener("timeupdate", e => {
  let currentTime = e.target.currentTime;
  let percent = (currentTime / mainVideo.duration) * 100;
  progressBar.style.width = `${percent}%`;
  currentVidTime.innerText = formatTime(currentTime);
});

// Seek video
videoTimeline.addEventListener("click", e => {
  let timelineWidth = videoTimeline.clientWidth;
  let offsetX = e.offsetX;
  mainVideo.currentTime = (offsetX / timelineWidth) * mainVideo.duration;
});

// Play / Pause
playPauseBtn.addEventListener("click", () => {
  if (mainVideo.paused) {
    mainVideo.play();
    playPauseBtn.classList.replace("fa-play", "fa-pause");
  } else {
    mainVideo.pause();
    playPauseBtn.classList.replace("fa-pause", "fa-play");
  }
});

// Skip
skipBackward.addEventListener("click", () => mainVideo.currentTime -= 5);
skipForward.addEventListener("click", () => mainVideo.currentTime += 5);

// Volume
volumeSlider.addEventListener("input", e => {
  mainVideo.volume = e.target.value;
  volumeBtn.classList.toggle("fa-volume-xmark", mainVideo.volume === 0);
  volumeBtn.classList.toggle("fa-volume-high", mainVideo.volume > 0);
});

volumeBtn.addEventListener("click", () => {
  if (mainVideo.volume > 0) {
    mainVideo.volume = 0;
    volumeSlider.value = 0;
    volumeBtn.classList.replace("fa-volume-high", "fa-volume-xmark");
  } else {
    mainVideo.volume = 0.5;
    volumeSlider.value = 0.5;
    volumeBtn.classList.replace("fa-volume-xmark", "fa-volume-high");
  }
});

// Speed
speedBtn.addEventListener("click", () => {
  speedOptions.classList.toggle("show");
});

speedOptions.querySelectorAll("li").forEach(option => {
  option.addEventListener("click", () => {
    speedOptions.querySelector(".active").classList.remove("active");
    option.classList.add("active");
    mainVideo.playbackRate = option.dataset.speed;
    speedOptions.classList.remove("show");
  });
});

// Fullscreen
fullscreenBtn.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    container.requestFullscreen();
    fullscreenBtn.classList.replace("fa-expand", "fa-compress");
  } else {
    document.exitFullscreen();
    fullscreenBtn.classList.replace("fa-compress", "fa-expand");
  }
});
