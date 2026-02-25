
        AOS.init({
        duration: 1000,
        once: false,        // animation only once
        offset: 100,       // trigger earlier
        easing: 'ease-in-out'
        });
    

        document.addEventListener('DOMContentLoaded', function() {
          if (document.querySelector('.typewriter')) {
            new Typed('.typewriter', {
              strings: ['Graphic Designer', 'UI/UX designer', 'Web Designer'],
              typeSpeed: 50,
              backSpeed: 30,
              loop: true
            });
          }

          if (document.querySelector('.typewriter2')) {
            new Typed('.typewriter2', {
              strings: ['lasts forever', 'is timeless', 'is eternal'],
              typeSpeed: 100,
              backSpeed: 70,
              loop: true
            });
          }
        });


		
		$(document).ready(function () {
  $("#contactForm").submit(function (e) {
    e.preventDefault();

    let name = $("#name").val().trim();
    let email = $("#email").val().trim();
    let message = $("#yourmessage").val().trim();

    if (name === "" || email === "" || message === "") {
      $("#formStatus")
        .text("Please fill in all fields.");
      return;
    }

    $("#formStatus")
      .css("color", "#aaa")
      .text("Sending...");

    // Fake success (replace with real API later)
    setTimeout(function () {
      $("#formStatus")
        .css("color", "#4caf50")
        .text("Message sent successfully ✨");

      $("#contactForm")[0].reset();
    }, 1000);
  });
});

    
        window.addEventListener('DOMContentLoaded', function() {
          var home = document.getElementById('home');
          if (home) {
            home.scrollIntoView({ behavior: 'smooth' });
          }

          // Modal functionality (guard against missing elements)
          var modal = document.getElementById("myModal");
          var modalImg = document.getElementById("img01");
          var captionText = document.getElementById("caption");

          // Get the <span> element that closes the modal
          var span = document.getElementsByClassName("close")[0];

          // When the user clicks on <span> (x), close the modal
          if (span) {
            span.onclick = function() {
              if (modal) modal.style.display = "none";
            }
          }

          // Close modal when clicking outside the image
          window.onclick = function(event) {
            if (modal && event.target == modal) {
              modal.style.display = "none";
            }
          }
        });

// Function to open modal for portfolio images
function openModal(src, alt) {
  var modal = document.getElementById("myModal");
  var modalImg = document.getElementById("img01");
  var captionText = document.getElementById("caption");
  
  modal.style.display = "block";
  modalImg.src = src;
  captionText.innerHTML = alt;
}