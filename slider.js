const swiper = new Swiper("#hero-slider", {
    slidesPerView: "auto",
    centeredSlides: true,
    lazyLoading: true,
    loop: true,
    spaceBetween: 3,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    keyboard: {
        enabled: true,
    },

    // If we need pagination
    pagination: {
        el: "#hero-slider .swiper-pagination",
        dynamicBullets: false,
        clickable: true,
    },

    // Responsive breakpoints
    // breakpoints: {
    //     640: {
    //         slidesPerView: 1.25,
    //         spaceBetween: 2,
    //     },
    //     1024: {
    //         slidesPerView: 1,
    //         spaceBetween: 3,
    //     },
    // },
});
const testimonialSwiper = new Swiper("#testimonial-slider", {
    slidesPerView: "auto",
    centeredSlides: true,
    lazyLoading: true,
    loop: true,
    spaceBetween: 30,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    keyboard: {
        enabled: true,
    },

    // If we need pagination
    pagination: {
        el: "#testimonial-slider .swiper-pagination",
        dynamicBullets: false,
        clickable: true,
    },
});
const teamSwiper = new Swiper("#team-slider", {
    slidesPerView: "auto",
    centeredSlides: true,
    lazyLoading: true,
    loop: true,
    spaceBetween: 3,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    keyboard: {
        enabled: true,
    },

    // If we need pagination
    pagination: {
        el: "#team-slider .swiper-pagination",
        dynamicBullets: false,
        clickable: true,
    },
});
const offerSwiper = new Swiper("#offer-slider", {
    slidesPerView: "1",
    centeredSlides: true,
    lazyLoading: true,
    loop: true,
    spaceBetween: 40,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    keyboard: {
        enabled: true,
    },
    scrollbar: {
        el: ".swiper-scrollbar",
        hide: false,
    },
    // Responsive breakpoints
    breakpoints: {
        768: {
            slidesPerView: 1.5,
            spaceBetween: 80,
        },
    },
});

// Script For Find The OverFlow Element In The Website.

// var docWidth = document.documentElement.offsetWidth;
// [].forEach.call(document.querySelectorAll('*'), function(el) {
//   if (el.offsetWidth > docWidth) {
//     console.log(el); // Logs the overflowing element to the console
//     el.style.border = '1px solid red'; // Visually highlights the element
//   }
// });
$(document).ready(function () {
    $(".showBtn").click(function () {
        $('.card').removeClass("active");
        $(this).parent().parent('.card').addClass("active");
    });
    $(".hideBtn").click(function () {
        $(this).parent().parent().parent('.card').removeClass("active");
    });
});
