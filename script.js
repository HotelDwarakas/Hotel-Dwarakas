const slides =
document.querySelectorAll(".slide");

let index = 0;

/* SHOW IMAGE */

function showSlide(){

  slides.forEach((slide)=>{
    slide.classList.remove("active");
  });

  slides[index]
  .classList.add("active");

}

/* NEXT BUTTON */

function nextSlide(){

  index++;

  if(index >= slides.length){
    index = 0;
  }

  showSlide();

}

/* PREVIOUS BUTTON */

function prevSlide(){

  index--;

  if(index < 0){
    index = slides.length - 1;
  }

  showSlide();

}

/* AUTO SLIDE 7 SECONDS */

setInterval(nextSlide, 2000);






/* VIDEO PLAY FIX */


video.play().catch(() => {

  document.addEventListener("click", () => {
    video.play();
  });

});

/* VIEW COUNTER */

let views = localStorage.getItem("hotelViews");

if(views == null){

  views = 0;

}

views++;

localStorage.setItem("hotelViews", views);

document.getElementById("view-count").innerText = views;