// console.log('songs');
let currentSong = new Audio();
let songs;
let currFolder;
function secondsToMinutesSeconds(seconds) {
  if (isNaN(seconds) || seconds < 0) {
    return "00:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  const formattedMinutes = String(minutes).padStart(2, '0');
  const formattedSeconds = String(remainingSeconds).padStart(2, '0');

  return `${formattedMinutes}:${formattedSeconds}`;
}
async function getSongs(folder) {
  currFolder= folder;
  let a = await fetch(`/${folder}/`);
  let response = await a.text();
  // console.log(response);
  let div = document.createElement("div");
  div.innerHTML = response;
  let as = div.getElementsByTagName("a");
  // console.log(as)
   songs = [];
  for (let index = 0; index < as.length; index++) {
    const element = as[index];
    if (element.href.endsWith(".mp3")) {
      songs.push(element.href.split(`${folder}`)[1]);
    }
 
  }

  // console.log(songs)

  let songsList = document.querySelector(".songs-list").getElementsByTagName("ul")[0];
  songsList.innerHTML=""  //whenever ckicked other new album previous album songs will be replaced by new

  for (const song of songs) {

    songsList.innerHTML += `<li>  <img class="invert" src="svgs/music.svg" alt="">
    <div class="info">
        
        <div class="name">${song.replaceAll("%20", " ")}</div>
     <div class="artist">Artist Name</div>
 </div>
 <div class="play-now">
    <span>Play Now</span>
     <img class="invert" src="svgs/playbtn.svg" alt="">
 </div></li>`
//  console.log(song)
  }

  // Attach an event listener to each song
  Array.from(document.querySelector(".song-card").getElementsByTagName("li")).forEach(e => {
    e.addEventListener("click", element => {
      playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
      // console.log(e.querySelector(".info").firstElementChild.innerHTML.trim())

    })
  })
  return songs;
  
}
const playMusic = (track, pause = false) => {
  currentSong.src = `/${currFolder}/` + track;
  if (!pause) {

    currentSong.play();
    play.src = "svgs/pause.svg"
  }
  document.querySelector(".songinfo").innerHTML = decodeURI(track);
  document.querySelector(".songtime").innerHTML = "00:00/00:00";

}
async function displayAlbums(){
  let a = await fetch(`/songs/`);
  let response = await a.text();
  let div = document.createElement("div");
  div.innerHTML = response;
  // console.log(div);
  let anchors = div.getElementsByTagName("a")
  let cardContainer= document.querySelector(".card-container")
  // console.log(anchors)
     let array= Array.from(anchors)
    for (let index = 0; index < array.length; index++) {
      const e= array[index];
      
    
    if(e.href.includes("/songs/")){
       
      let folder=e.href.split("/").slice(-2)[0]
      
      // getting metadata of folders
      let a = await fetch(`/songs/${folder}/info.json`);
  let response = await a.json();
  // console.log(response)
    cardContainer.innerHTML += ` <div data-folder="${folder}" class="card">
    <div class="play">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M18.8906 12.846C18.5371 14.189 16.8667 15.138 13.5257 17.0361C10.296 18.8709 8.6812 19.7884 7.37983 19.4196C6.8418 19.2671 6.35159 18.9776 5.95624 18.5787C5 17.6139 5 15.7426 5 12C5 8.2574 5 6.3861 5.95624 5.42132C6.35159 5.02245 6.8418 4.73288 7.37983 4.58042C8.6812 4.21165 10.296 5.12907 13.5257 6.96393C16.8667 8.86197 18.5371 9.811 18.8906 11.154C19.0365 11.7084 19.0365 12.2916 18.8906 12.846Z" stroke="#000000" stroke-width="1.5" stroke-linejoin="round" fill="#000000"/>
        </svg>
      </div>
      
    <img src="/songs/${folder}/cover.jpeg" alt="">
    <h3>${response.title}</h3>
    <p>${response.discription}</p>
</div>`

    }
  }
    // load folder when card is clicked

    Array.from(document.getElementsByClassName("card")).forEach(e=>{
      // console.log(e)
      e.addEventListener("click", async (item)=>{
        console.log(item.currentTarget.dataset.folder)
        songs =await getSongs(`songs/${item.currentTarget.dataset.folder}/`)
       playMusic(songs[0])  // playing first song whenever new folder is loaded
      })
  
    })

}

async function main() {
  // getting list of songs
    await getSongs("songs/cs/");

  //  for displaying on albumbs on the page
  displayAlbums();

  // for showing one song onload
  playMusic(songs[0], true)
  // console.log(songs)

  // event listerner to play,previous, next
  play.addEventListener("click", () => {
    if (currentSong.paused) {
      currentSong.play();
      play.src = "svgs/pause.svg"
    }
    else {
      currentSong.pause();
      play.src = "svgs/playbtn.svg"
    }
  })

  // time updating
  currentSong.addEventListener("timeupdate", () => {
    // console.log(currentSong.currentTime, currentSong.duration)
    document.querySelector(".songtime").innerHTML = `${secondsToMinutesSeconds(currentSong.currentTime)}/${secondsToMinutesSeconds(currentSong.duration)}`
    document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";
  })
  // adding event listener to seekbar
  document.querySelector(".seekbar").addEventListener("click", (e) => {
    const seekbarRect = document.querySelector(".seekbar").getBoundingClientRect();
    // console.log(seekbarRect.width, e.offsetX);
    let percent = (e.offsetX / seekbarRect.width) * 100;
    document.querySelector(".circle").style.left = percent + "%";
    currentSong.currentTime = (currentSong.duration * percent) / 100;
  });
  // adding event listerner to hamburger
  document.querySelector(".hamburger").addEventListener("click", ()=>{
    
    document.querySelector(".left").style.left= "0"
  })
  // adding event listerner to close button
  document.querySelector(".close").addEventListener("click", ()=>{
    
    document.querySelector(".left").style.left= "-120%"
  })
  // adding event listener to previous
  previous.addEventListener("click", ()=>{
    console.log("previous clicked")
    let index= songs.indexOf(currentSong.src.split("/").slice(-1)[0])
    // console.log(songs, index , songs.length)
    
    if((index-1)>= 0){
      playMusic(songs[index-1])
    }
  })
  // adding event listener to next
  next.addEventListener("click", ()=>{
    console.log("next clicked")
    // currentSong.pause()
    let index= songs.indexOf(currentSong.src.split("/").slice(-1)[0])
    
    console.log(songs, index , songs.length)
    
    if((index+1)< songs.length){
      playMusic(songs[index+1])
    }
  })
  // adding elvent listener to volume icon
  


  // adding event listener to volume
  let range=document.querySelector(".range").getElementsByTagName("input")[0]
  range.addEventListener("change" , (e)=>{
    // console.log(e, e.target , e.target.value)
    currentSong.volume= parseInt(e.target.value)/100
    if(e.target.value==0){
      volume.src="svgs/mute.svg"
    }
    else{
      volume.src="svgs/volume.svg"

    }
  
  })
  // adding event listener to mute the track
  volume.addEventListener("click" , e=>{
    console.log(e.target)
    if(e.target.src.includes("volume.svg")){
      e.target.src = e.target.src.replace("volume.svg", "mute.svg")
      currentSong.volume =0;
      range.value= 0

    }
    else{
      e.target.src = e.target.src.replace("mute.svg","volume.svg")
      currentSong.volume =0.4;
      range.value= 40;

    }
  })


  


}
main();