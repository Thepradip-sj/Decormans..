

var b = document.getElementById('menuBtn'),
        m = document.getElementById('menu'),
        s = document.getElementById('slider');
      b.addEventListener('click', function() {
        b.classList.toggle('open');
        m.classList.toggle('open')
      });
      m.addEventListener('click', function(e) {
        if (e.target.tagName === 'A') {
          b.classList.remove('open');
          m.classList.remove('open')
        }
      });

      function center() {
        s.scrollLeft = (s.scrollWidth - s.clientWidth) / 2
      }
      window.addEventListener('load', center);
      window.addEventListener('resize', center);

          // ------------------swiper------------------

 var swiper = new Swiper(".mySwiper", {

    slidesPerView: 4,
    centeredSlides: true,
    spaceBetween: 16,

    loop: true,
    speed: 900,

    autoplay: {
        delay: 1000,
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    breakpoints: {
        320: {
            slidesPerView: 2,
            spaceBetween: 10,
        },

        576: {
            slidesPerView: 3,
            spaceBetween: 12,
        },

        992: {
            slidesPerView: 4,
            spaceBetween: 16,
        },
    },
    on: {
        init: function () {
            this.slides.forEach((slide) => {
                const index = Number(slide.dataset.swiperSlideIndex);

                slide.style.paddingTop = index % 2 === 0 ? "40px" : "0";
                slide.style.paddingBottom = index % 2 !== 0 ? "40px" : "0";
            });
        }
    }

});

// ---------------------tab---------------------------

    const tabs = document.querySelectorAll(".project-tabs .tablinks");
    const cards = document.querySelectorAll(".projects-grid > .projects-card-wrap");

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(item => item.classList.toggle("active", item === tab));
            cards.forEach(card => {
                card.classList.toggle("active-card", card.dataset.category === tab.dataset.filter);
            });
        });
    });