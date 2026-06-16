const toggle = document.querySelector('.hide')
const button = document.querySelector('.g-button')
const img = document.querySelector('.img')
button.addEventListener('click', () =>{
    toggle.style.display = 'block'
})
img.addEventListener('click', () =>{
    toggle.style.display = 'none'
})