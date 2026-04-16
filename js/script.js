// gsap smoother scroll
// gsap.config({trialWarn: false});
// let playhead = { frame: 0, totalFrames: 0 };
// let totalFrames = 0;
// let animation = lottie.loadAnimation({
//   container: document.querySelector("#lottie_1"),
//   renderer: "svg",
//   loop: false,
//   autoplay: false,
//   path: "LOTTIE/animation1.json"
// });

// // console.log(animation.totalFrames);

// animation.addEventListener("DOMLoaded", function () {
//   // no idea why this isn't being called? 
//   // console.log("loaded");
//   // console.log(animation.totalFrames);
//   playhead.totalFrames = animation.totalFrames - 1;
//   ScrollTrigger.refresh();
// });

// gsap.to(playhead, {
//   frame: () => playhead.totalFrames,
//   ease: "none",
//   onUpdate: () => {
//     // console.log('frame value', animation.totalFrames, 'playhead value', playhead.frame);
//     animation.goToAndStop(playhead.frame, true);
//   },
//   scrollTrigger: {
//     trigger: ".home",
//     start: "center center",
//     end: "100%",
//     scrub: 1,
//     pin: true,
//     invalidateOnRefresh: true
//   }
// });


// lottie animation - navbar
lottie.loadAnimation({
  container: document.getElementById('nav_flip'),
  renderer: 'svg',
  loop: true,
  autoplay: true,
  path: './image/nav/page_flip.json'
});

const animation2 = lottie.loadAnimation({
  container: document.querySelector(".svg-target"),
  renderer: "svg",
  loop: false,
  autoplay: false,
  path: "LOTTIE/TerraTechpack.json"
});

const lottiePlayhead = { frame: 0 };
animation2.addEventListener("data_ready", () => {
  gsap.to(lottiePlayhead, {
    frame: animation2.totalFrames - 1,
    ease: "none",
    onUpdate: () => animation2.goToAndStop(lottiePlayhead.frame, true),
    scrollTrigger: {
      trigger: ".container2",
      pin: true,
      start: "center center",
      end: "600%",
      scrub: 2,
    }
  });
});

// Contact form style effects

(function($){"use strict";var input=$('.validate-input .input100');$('.validate-form').on('submit',function(){var check=true;for(var i=0;i<input.length;i++){if(validate(input[i])==false){showValidate(input[i]);check=false;}}
return check;});$('.validate-form .input100').each(function(){$(this).focus(function(){hideValidate(this);});});function validate(input){if($(input).attr('type')=='email'||$(input).attr('name')=='email'){if($(input).val().trim().match(/^([a-zA-Z0-9_\-\.]+)@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.)|(([a-zA-Z0-9\-]+\.)+))([a-zA-Z]{1,5}|[0-9]{1,3})(\]?)$/)==null){return false;}}
else{if($(input).val().trim()==''){return false;}}}
function showValidate(input){var thisAlert=$(input).parent();$(thisAlert).addClass('alert-validate');}
function hideValidate(input){var thisAlert=$(input).parent();$(thisAlert).removeClass('alert-validate');}}) ;

$(document).ready(function () {
  $('.navbar-nav a').on('click', function () {
     $('.navbar-collapse').collapse('hide');
  });
});


// const bg = document.getElementById('final-animamte');
// const randomColor = () => {
//   return Math.floor(Math.random() * 255);
// };
// bg.addEventListener('click', () => {
//   bg.style.backgroundColor = `rgba(${randomColor()}, ${randomColor()}, ${randomColor()})`;
// });

// function changeImgColor(){
//   getImage = document.querySelector("#change-img img");
//   getImage.src="./image/white-img.webp"
// }
// function changeImgColor2(){
//   getImage = document.querySelector("#change-img img");
//   getImage.src="./image/black-img.webp"
// }
// function changeImgColor3(){
//   getImage = document.querySelector("#change-img img");
//   getImage.src="./image/transparent-img.webp"
// }



// Product pop up box code
  // document.addEventListener("DOMContentLoaded", function(){

  //   var round120 = document.getElementById('roundContainer120ml');
  //   round120.addEventListener("click", function(){
  //     var overlayContainer = document.querySelector('#round120');
  //     overlayContainer.classList.add('active');
  //     if(overlayContainer){ 

  //       var overlayBox = document.querySelector('.overlay-box');
  //       overlayBox.classList.add('active');
  //       if(overlayBox) {
  //         setTimeout(() => {
  //           overlayContainer.classList.add('bg');
  //         }, 500);
          
  //       }
  //     }
  //   });
  //   var round250 = document.getElementById('roundContainer250ml');
  //   round250.addEventListener("click", function(){
  //       var overlayContainer = document.querySelector('#round250');
  //       overlayContainer.classList.add('active');
        
  //       if (overlayContainer){ 
  //           var overlayBox = overlayContainer.querySelector('.overlay-box');
  //           if (overlayBox) {
  //               overlayBox.classList.add('active');
  //           }
  //       }
  //   });
  //   var round1000 = document.getElementById('roundContainer1000ml');
  //   round1000.addEventListener("click", function(){
  //       var overlayContainer = document.querySelector('#round1000');
  //       overlayContainer.classList.add('active');
        
  //       if (overlayContainer){ 
  //           var overlayBox = overlayContainer.querySelector('.overlay-box');
  //           if (overlayBox) {
  //               overlayBox.classList.add('active');
  //           }
  //       }
  //   });
  //   var glass250 = document.getElementById('glassRound250');
  //   glass250.addEventListener("click", function(){
  //       var overlayContainer = document.querySelector('#glass250');
  //       overlayContainer.classList.add('active');
        
  //       if (overlayContainer){ 
  //           var overlayBox = overlayContainer.querySelector('.overlay-box');
  //           if (overlayBox) {
  //               overlayBox.classList.add('active');
  //           }
  //       }
  //   });
  //   var round300 = document.getElementById('roundContainer300ml');
  //   round300.addEventListener("click", function(){
  //       var overlayContainer = document.querySelector('#round300');
  //       overlayContainer.classList.add('active');
        
  //       if (overlayContainer){ 
  //           var overlayBox = overlayContainer.querySelector('.overlay-box');
  //           if (overlayBox) {
  //               overlayBox.classList.add('active');
  //           }
  //       }
  //   });
  //   var container500450 = document.getElementById('container500gm450ml');
  //   container500450.addEventListener("click", function(){
  //       var overlayContainer = document.querySelector('#container500450');
  //       overlayContainer.classList.add('active');
        
  //       if (overlayContainer){ 
  //           var overlayBox = overlayContainer.querySelector('.overlay-box');
  //           if (overlayBox) {
  //               overlayBox.classList.add('active');
  //           }
  //       }
  //   });
  //   var container500 = document.getElementById('container500ml');
  //   container500.addEventListener("click", function(){
  //       var overlayContainer = document.querySelector('#container500');
  //       overlayContainer.classList.add('active');
        
  //       if (overlayContainer){ 
  //           var overlayBox = overlayContainer.querySelector('.overlay-box');
  //           if (overlayBox) {
  //               overlayBox.classList.add('active');
  //           }
  //       }
  //   });
  //   var round750 = document.getElementById('roundContainer750ml');
  //   round750.addEventListener("click", function(){
  //       var overlayContainer = document.querySelector('#round750');
  //       overlayContainer.classList.add('active');
        
  //       if (overlayContainer){ 
  //           var overlayBox = overlayContainer.querySelector('.overlay-box');
  //           if (overlayBox) {
  //               overlayBox.classList.add('active');
  //           }
  //       }
  //   });
  //   var rectangle750 = document.getElementById('rectangular750ml');
  //   rectangle750.addEventListener("click", function(){
  //       var overlayContainer = document.querySelector('#rectangle750');
  //       overlayContainer.classList.add('active');
        
  //       if (overlayContainer){ 
  //           var overlayBox = overlayContainer.querySelector('.overlay-box');
  //           if (overlayBox) {
  //               overlayBox.classList.add('active');
  //           }
  //       }
  //   });
  //   var sweet250 = document.getElementById('sweetBox250gms');
  //   sweet250.addEventListener("click", function(){
  //       var overlayContainer = document.querySelector('#sweet250');
  //       overlayContainer.classList.add('active');
        
  //       if (overlayContainer){ 
  //           var overlayBox = overlayContainer.querySelector('.overlay-box');
  //           if (overlayBox) {
  //               overlayBox.classList.add('active');
  //           }
  //       }
  //   });
  //   var sweet500 = document.getElementById('sweetBox500gms');
  //   sweet500.addEventListener("click", function(){
  //       var overlayContainer = document.querySelector('#sweet500');
  //       overlayContainer.classList.add('active');
        
  //       if (overlayContainer){ 
  //           var overlayBox = overlayContainer.querySelector('.overlay-box');
  //           if (overlayBox) {
  //               overlayBox.classList.add('active');
  //           }
  //       }
  //   });
    
    
  //   // Exit Button Code
  //   var exitBtns = document.getElementsByClassName('popExitBtn');
  //   for (var i = 0; i < exitBtns.length; i++) {
  //     exitBtns[i].addEventListener("click", function(){
  //       var overlayContainer = this.closest('.overlay-container');
  //       var overlayBox = document.querySelector('.overlay-box');
  //       if (overlayContainer) {
  //         overlayContainer.classList.remove('active');
  //         overlayContainer.classList.remove('bg');
  //         overlayBox.classList.remove('active');
  //       } 
  //     });
  //   }
  //   var overlayContainerMain = document.getElementsByClassName('overlay-container');
  //   for (var j = 0; j < overlayContainerMain.length; j++) {
  //     overlayContainerMain[j].addEventListener("click", function(){
  //       this.classList.remove('active');
  //     });
  //   }
  // });

  document.addEventListener("DOMContentLoaded", function(){
    var backToTopBtn = document.getElementById('backToTop');
    backToTopBtn.addEventListener("click", function () {
      scrollToTopWithAnimation();
    });
  
    function scrollToTopWithAnimation() {
      // Get the current scroll position
      var currentScroll = window.scrollY || document.documentElement.scrollTop;
  
      // Calculate the step size for the animation
      var step = Math.floor(currentScroll / 20);
  
      function animateScroll() {
        if (currentScroll > 0) {
          // Scroll by the step size
          window.scrollTo(0, currentScroll);
          
          // Update the current scroll position
          currentScroll -= step;
  
          // Continue the animation
          window.requestAnimationFrame(animateScroll);
        } else {
          // Scroll to the top
          window.scrollTo(0, 0);
        }
      }
  
      // Start the animation
      animateScroll();
    }
    window.addEventListener("scroll", function () {
      // Get the current scroll position
      var scrollPosition = window.scrollY || document.documentElement.scrollTop;
  
      // Check if the scroll position is greater than or equal to 400
      if (scrollPosition >= 1100) {
        // Show the backToTop button
        backToTopBtn.style.display = "flex";
      } else {
        // Hide the backToTop button
        backToTopBtn.style.display = "none";
      }
    });
  
    
  });

  // document.addEventListener("DOMContentLoaded", () => {
  //   function counter(id, start, end, duration) {
  //    let obj = document.getElementById(id),
  //     current = start,
  //     range = end - start,
  //     increment = end > start ? 1 : -1,
  //     step = Math.abs(Math.floor(duration / range)),
  //     timer = setInterval(() => {
  //      current += increment;
  //      obj.textContent = current + " +";
  //      if (current == end) {
  //       clearInterval(timer);
  //      }
  //     }, step);
  //   }
  //   counter("count1", 0, 150, 13000);
  //   counter("count2", 0, 300, 12500);
  //   counter("count3", 0, 20, 13000);
  //  });
   
  document.addEventListener("DOMContentLoaded", () => {
    function counter(id, start, end, duration) {
        let obj = document.getElementById(id),
            current = start,
            range = end - start,
            increment = end > start ? 1 : -1,
            step = Math.abs(Math.floor(duration / range)),
            timer = setInterval(() => {
                current += increment;
                obj.textContent = current + " +";
                if (current == end) {
                    clearInterval(timer);
                }
            }, step);
    }

    function handleScroll() {
        var getPos = window.scrollY || document.documentElement.scrollTop;

        if (getPos >= 1200) {
            counter("count1", 0, 150, 3000);
            counter("count2", 0, 300, 3000);
            counter("count3", 0, 20, 3000);
            // Remove the event listener after triggering the counters
            window.removeEventListener("scroll", handleScroll);
        }
    }

    window.addEventListener("scroll", handleScroll);

});


// document.addEventListener("DOMContentLoaded", function () {
//   const videoPreloader = document.querySelector("#preloader video");

//   // Show the content when the video has finished loading
//   videoPreloader.addEventListener("loadeddata", function () {
//     document.querySelector(".inner-contents").style.display = "block";
//     document.querySelector("#preloader").style.display = "none";
//   });
// });
$(document).ready(function () {
  setTimeout(function () {
    $('#preloader').addClass('loaded');

    // Once the container has finished, the scroll appears
    if ($('#preloader').hasClass('loaded')) {
      // It is so that once the container is gone, the entire preloader section is deleted
      $('#preloader').delay(1500).queue(function () {
        $(this).addClass('fadePre');
        if ($('#preloader').hasClass('fadePre')) {
          $("#preloader").delay(200).queue(function () {
            // Remove the overflow: hidden from body when preloader is removed
            $('body').css('overflow', 'auto');
            $(this).remove();
            $(this).css('display', 'none');
          })
        }
      });
    }
  }, 3000);
});

document.addEventListener("DOMContentLoaded", ()=>{
  // if (performance.navigation.type === 1) {
  //   // If it's a reload, modify the URL
  //   window.location.href = 'http://127.0.0.1:5501/index.html';
  // }

  // Round 120ml Interactive image change:
   
  document.querySelectorAll('.light-container1').forEach(function(container) {
    const image = container.querySelector('.interactiveImg');
    const whiteButton = container.querySelector('.white-color-btn');
    const blackButton = container.querySelector('.black-color-btn');
    const transparentButton = container.querySelector('.transparent-color-btn');
  
    whiteButton.addEventListener('click', function() {
      const imageSrc = whiteButton.getAttribute('data-image-src');
      image.src = imageSrc;
    });
  
    blackButton.addEventListener('click', function() {
      const imageSrc = blackButton.getAttribute('data-image-src');
      image.src = imageSrc;
    });
  
    transparentButton.addEventListener('click', function() {
      const imageSrc = transparentButton.getAttribute('data-image-src');
      image.src = imageSrc;
    });
  });

});

document.getElementById('contactForm').addEventListener('submit', function(event) {
  event.preventDefault();
  var miniWindow = window.open('', 'miniWindow', 'width=400,height=200');
  this.target = 'miniWindow';
  this.submit();
  miniWindow.focus();
});
function clearFormFields() {
  document.getElementById('contactForm').reset();
}

