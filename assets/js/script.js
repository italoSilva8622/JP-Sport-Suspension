//Animação do header ao rolar a página
const header = document.querySelector('header')
window.addEventListener('scroll', () => {
    if(window.scrollY > 50){
        header.classList.add('rolando')
    }else {
        header.classList.remove('rolando')
    }
})