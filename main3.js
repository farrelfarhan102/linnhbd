const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicToggle");

btn.addEventListener("click", function(){

if(music.paused){
music.play();
btn.innerHTML = "⏸";
}else{
music.pause();
btn.innerHTML = "▶";
}

});