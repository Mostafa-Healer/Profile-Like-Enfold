
let dd = document.querySelector('.home-child');


// 1. مصفوفة بالصور اللي عايز تجهزها
const imagesToPreload = ["./images/2.jpg", "./images/3.jpg"];

// 2. كود التحميل المسبق (Preload)
imagesToPreload.forEach((src) => {
    const img = new Image();
    img.src = src;
});

// 3. الكود بتاعك زي ما هو بس هيشتغل بسلاسة دلوقتي
setTimeout(() => {
    dd.style.backgroundImage = "url('./images/2.jpg')";
}, 1000);

setTimeout(() => {
    dd.style.backgroundImage = "url('./images/3.jpg')";
}, 2000);


let navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.marginTop = "0px";
    } else {
        navbar.style.marginTop = "-50px";
    }
});





