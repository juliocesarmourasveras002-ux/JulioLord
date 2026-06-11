let btnNext = document.querySelector('.next')
let btnBack = document.querySelector('.back')

let container = document.querySelector('.container')
let list = document.querySelector('.container .list')
let thumb = document.querySelector('.container .thumb')

btnNext.onclick = () => moveitensonclick('next')
btnBack.onclick = () => moveitensonclick('back')

function moveitensonclick(type) {
    let listitems = document.querySelectorAll('.list .list-item')
    let thumbitems = document.querySelectorAll('.thumb .thumb-item')

    if (type === 'next') {
        list.appendChild(listitems[0])
        thumb.appendChild(thumbitems[0])
        container.classList.add('next')
    } else {
        list.insertBefore(listitems[listitems.length - 1], listitems[0])
        thumb.insertBefore(thumbitems[thumbitems.length - 1], thumbitems[0])
         container.classList.add('back')
        }
        
        setTimeout(() => {
    container.classList.remove('next')
    container.classList.remove('back')
}, 3000)

}

