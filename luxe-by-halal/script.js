// Load More Button (dummy behavior)
document.addEventListener('DOMContentLoaded', () => {
  const loadMoreBtn = document.querySelector('.load-more');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      alert('Loading more products... (Functionality coming soon)');
    });
  }

  // Add to Cart Buttons
  const cartButtons = document.querySelectorAll('.add-btn');
  cartButtons.forEach(btn =>
    btn.addEventListener('click', () => {
      alert('Added to cart!');
    })
  );
});

//slideshow
let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  const slides = document.getElementsByClassName("slide");
  const dots = document.getElementsByClassName("dot");

  if (n > slides.length) { slideIndex = 1 }
  if (n < 1) { slideIndex = slides.length }

  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }

  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].className += " active";
}

// Optional: Auto Slide
setInterval(() => {
  plusSlides(1);
}, 5000); // Change slide every 5s


//nav
