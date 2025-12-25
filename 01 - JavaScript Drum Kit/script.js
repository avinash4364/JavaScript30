// each keyboard event has a property Keycode which is equal to its unicode(for alphabets we take capital letters so if we press a key then its keycode will be set to 65 which is unicode value of A)
// but we will not use keycode as it is being deprecated from javascript and instead use .code property of keyboard event to select to each of the keys we press down

const keys = document.querySelectorAll(".key");

function playAudio(e) {
    console.log(e);
    const key = document.querySelector(`.key[data-key="${e.keyCode}"]`);
    const audio = document.querySelector(`audio[data-key="${e.keyCode}"]`);
    if (!key) return; // this will return if we anything press any key other than asdfghjkl because then key will be null
    audio.currentTime = 0; // this will set the playback time of the audio(HTMLMediaElement) to 0 (in seconds) so we can play continuously rather than playing a sound and waiting for it to finish (if we are pressing the key faster than the audio playback length)

    audio.play();
    key.classList.add("playing");
}

// we can also remove the animation using setTimeout() function and set its delay equal to transition-time but that is not efficient(if someone can change the time in the css so we have to change in the js file too) so we will use a transitionend event

function removeTransition(e) {
    console.log(e);
    if (e.propertyName !== "transform") return;
    this.classList.remove("playing");
}

// The transitionend event is fired when a CSS transition(example transform or border or box-shadow etc.) has completed(at the end of transition duration(css property)). In the case where a transition is removed before completion, such as if the transition-property is removed or display is set to none, then the event will not be generated.

keys.forEach((key) => {
    key.addEventListener("transitionend", removeTransition);
});

// window.addEventListener("keypress",playAudio) keypress is deprecated
window.addEventListener("keydown", playAudio);
