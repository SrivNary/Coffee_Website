const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");
menuOpenButton.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu");
});
menuCloseButton.addEventListener("click", () =>
    menuOpenButton.click());

const swiper = new Swiper('slider-wrapper', {
    loop: true,
    grabCursor:true,
    spaceBetween:25,
    
    pagination:{
        el:'.swiper-pagination',
        clickkable:true,
        dynamicBullets:true,
    },
    navigator:{
        nextEL:'.swiper-button-next',
        prevEL:'.swiper-button-prev',
    },
    breakpoints:{
        0:{
            sliderPerView:1
        },
        768:{
            sliderPerView:2
        },
        1024:{
            sliderPerView:3
        },
    }
})