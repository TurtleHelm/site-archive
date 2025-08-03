document.addEventListener('DOMContentLoaded', function () {
    const list = document.querySelector('.dynamic-list');
    const items = list.querySelectorAll('li');
    const itemHeight = items[0].offsetHeight;
    let index = 0;

    setInterval(() => {
        setTimeout(() => {
            index = (index + 1) % items.length;
            list.style.transform = `translateY(-${itemHeight * index}px)`;
        }, 1750);
    }, 3250);
});