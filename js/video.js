var video = document.querySelector(".video");

window.addEventListener("load", function() {
	console.log("Good job opening the window")

});

document.querySelector("#play").addEventListener("click", function() {
	video.play();
	console.log("Play Video");
});

document.querySelector("#pause").addEventListener("click", function(){
	video.pause();
	console.log("Pause Video");
})

document.querySelector("#slower").addEventListener("click", function(){
	video.playbackRate *= 0.9;
	console.log("Slow down video");
	console.log("Speed is " + video.playbackRate);
})

document.querySelector("#faster").addEventListener("click", function(){
	video.playbackRate /= 0.9;
	console.log("Speed up Video");
	console.log("Speed is " + video.playbackRate);
})

document.querySelector("#skip").addEventListener("click", function(){
	let newTime = video.currentTime + 10;
	if (newTime >= video.duration){
		video.currentTime = 0;
	} else{
		video.currentTime = newTime;
	}
	console.log("Skip ahead");
	console.log("Video current time is " + video.currentTime);
})

const mute = document.querySelector("#mute");
const slider = document.querySelector("#slider");

mute.addEventListener("click", function(){
	if (video.muted){
		video.muted = false;
		mute.textContent = "Mute";
		console.log("Unmute");
	} else{
		video.muted = true;
		mute.textContent = "Unmute";
		console.log("Mute");
	}
})

document.querySelector("#play").addEventListener("click", function(){
	document.querySelector("#volume").textContent = video.volume * 100 + "%";
})

slider.addEventListener("change", function(){
	video.volume = slider.value / 100;
	document.querySelector("#volume").textContent = slider.value + "%";
	console.log("The current value is " + video.volume);
})

document.querySelector("#vintage").addEventListener("click", function(){
	video.classList.add("oldSchool");
})

document.querySelector("#orig").addEventListener("click", function(){
	video.classList.remove("oldSchool");
})