//Animação do header ao rolar a página
const header = document.querySelector('header')
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('rolando')
    } else {
        header.classList.remove('rolando')
    }
})

//Animação dos números da section statistic 
const sectionNumber = document.getElementById('section-number')
const accountants = document.querySelectorAll('.number')
let animate = false

function calculateYears(dateString){
    const today = new Date()
    const [year, month, day] = dateString.split('-').map(Number)

    let years = today.getFullYear() - year
    const currentMonth = today.getMonth() + 1
    const currentDay = today.getDate()

    if (currentMonth < month || (currentMonth === month && currentDay < day)) {
        years--
    }

    return years

}

function animateNumbers() {
    accountants.forEach(counter => {
        const start = + (counter.getAttribute('data-inicio') || 0)
        const foundingDate = counter.getAttribute('data-fundacao')
        const target = foundingDate ? calculateYears(foundingDate) :    +counter.getAttribute('data-target')
        const suffix = counter.getAttribute('data-sufixo') || ''
        const duration = 2000
        const increment = (target - start) / (duration / 16)

        let actual = start

        const update = () => {
            actual += increment

            if (actual < target) {
                counter.innerText = Math.ceil(actual) + suffix
                requestAnimationFrame(update)
            } else {
                counter.innerText = target + suffix
            }
        }

        update()
    })
}

if (sectionNumber) {
    const observer = new IntersectionObserver((entry) => {
        if (entry[0].isIntersecting && !animate) {
            animateNumbers()
            animate = true
        }
    }, { threshold: 0.5 }
)

    observer.observe(sectionNumber)
}

//Animação das sections ao rolar a página
const observerSection = new IntersectionObserver((entry) => {
    entry.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active')

            observerSection.unobserve(entry.target)
        }
    })
}, {
    threshold: 0.15
})

document.querySelectorAll('.reveal').forEach((section) => {
    observerSection.observe(section)
})

// Menu Mobile (Hambúrguer)
const menuToggle = document.querySelector('.menu-toggle')
const navHeader = document.querySelector('.nav-header')

if (menuToggle && navHeader) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navHeader.classList.toggle('open')
        menuToggle.classList.toggle('active')
        menuToggle.setAttribute('aria-expanded', isOpen)
    })

    // Fecha o menu ao clicar em qualquer link
    navHeader.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navHeader.classList.remove('open')
            menuToggle.classList.remove('active')
            menuToggle.setAttribute('aria-expanded', 'false')
        })
    })
}