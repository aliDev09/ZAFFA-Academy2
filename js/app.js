document.querySelector('.lines').addEventListener('click', () => {
    // Переключаем класс на линии
    const lines = document.querySelector('.lines');
    lines.classList.toggle('active');

    // Переключаем видимость навигации
    const navLinks = document.querySelector('.header__nav-links');
    navLinks.classList.toggle('active');

    // Переключаем класс у блока контента, если это нужно
    const contentBlock = document.querySelector('.content__block');
    if (contentBlock) {
        contentBlock.classList.toggle('active');
    }
});

function toggleMenu() {
    const navLinks = document.querySelector('.header__nav-links');
    navLinks.classList.toggle('active');
}



document.addEventListener('DOMContentLoaded', () => {
    const parentContainers = document.querySelectorAll('.hover__block');
    const hoverBgs = document.querySelectorAll('.hover__bg');

    parentContainers.forEach((container, index) => {
        container.addEventListener('mouseover', () => {
            hoverBgs[index].style.opacity = '1';
            hoverBgs[index].style.visibility = 'visible';
        });

        container.addEventListener('mouseout', () => {
            hoverBgs[index].style.opacity = '0';

            
        });
    });
});

var swiper = new Swiper(".mySwiper", {

	slidesPerView: 'auto',
	centeredSlides: true,
	spaceBetween: 30,
	grabCursor: true,
	pagination: {
		el: ".swiper-pagination",
		clickable: true,
	},
    breakpoints: {
        // Экран шириной 1200px и более
        1200: {
            slidesPerView: 4,
            spaceBetween: 30,
        },
        // Экран шириной 992px и более
        992: {
            slidesPerView: 3,
            spaceBetween: 20,
        },
        // Экран шириной 768px и более
        768: {
            slidesPerView: 2,
            spaceBetween: 15,
        },
        // Экран шириной 576px и более
        576: {
            slidesPerView: 1,
            spaceBetween: 10,
        }
    }
});

document.addEventListener('DOMContentLoaded', function () {
    var imgGallery = document.getElementById('gallery');
    lightGallery(imgGallery, {
        thumbnail: true,  // Включение миниатюр
        selector: 'a'     // Используем ссылки как элементы для lightGallery
    });
});

window.addEventListener('load', function() {
    // Устанавливаем задержку в 3 секунды (3000 миллисекунд)
    setTimeout(function() {
      // Убираем loader
      document.getElementById('loader').style.display = 'none';
  
      // Показываем основной контент
      document.body.classList.add('loaded');
    }, 3000);  // 3 секунды задержки
  });