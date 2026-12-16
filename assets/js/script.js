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

function calculateYears(dateString) {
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
        const target = foundingDate ? calculateYears(foundingDate) : +counter.getAttribute('data-target')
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
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animate) {
                animateNumbers()
                animate = true
                observer.unobserve(entry.target)
            }
        })
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    })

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
    threshold: 0.02,
    rootMargin: '0px 0px -20px 0px'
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

// Banco de Dados das fotos de cada projeto da section project
const projectData = {
    'bmw-320i': {
        titulo: 'Bmw 320i',
        subtitulo: 'JP Sport Suspension / 01',
        descricao: 'Se liga nessa 320 GRINGA que veio até nós procurando um projeto top de susp pra ela, depois de algumas horas de conversa, optamos por instalar um kit susp a ar da @airmonster_performance com amortecedor e bolsas especiais da @formulaamortecedores kit com tudo q há de melhor no mercado. \n\nFoi escolhido uma montagem “Clean” para aproveitarmos ao máximo o espaço do porta malas. \n\n Estilo GRINGO!!!\n Made in Ceará',
        fotos: [
            './assets/img/Bmw-320/Bmw-07.jpeg',
            './assets/img/Bmw-320/Bmw-01.jpeg',
            './assets/img/Bmw-320/Bmw-02.jpeg',
            './assets/img/Bmw-320/Bmw-03.jpeg',
            './assets/img/Bmw-320/Bmw-04.jpeg',
            './assets/img/Bmw-320/Bmw-05.jpeg',
            './assets/img/Bmw-320/Bmw-06.jpeg',
            './assets/img/Bmw-320/Bmw-08.jpeg',
            './assets/img/Bmw-320/Bmw-09.jpeg',
            './assets/img/Bmw-320/Bmw-10.jpeg'
        ]
    },
    'honda-civic': {
        titulo: 'Honda Civic',
        subtitulo: 'JP Sport Suspension / 02',
        descricao: 'Uma Pausa para apreciarmos uma obra de arte…. Quem já esbarrou c esse carro aqui em Fortaleza?\n Civic que vem de uma série de setups e a cada estágio ele consegue se superar. Hj temos ele nessa configuração maravilhosa de rodas 17 tala 9 feita pela @rayswheels_official com susp a ar @castorsuspensoes que acompanha todas essas mudanças ao longo desses anos!',
        fotos: [
            './assets/img/Civic/Civic-01.jpeg',
            './assets/img/Civic/Civic-02.jpeg',
            './assets/img/Civic/Civic-03.jpeg',
            './assets/img/Civic/Civic-04.jpeg',
            './assets/img/Civic/Civic-05.jpeg',
            './assets/img/Civic/Civic-06.jpeg',
            './assets/img/Civic/Civic-07.jpeg',
            './assets/img/Civic/Civic-08.jpeg',
            './assets/img/Civic/Civic-09.jpeg',
            './assets/img/Civic/Civic-10.jpeg'
        ]
    },
    'kadett-gsi': {
        titulo: 'Chevrolet Kadett GSI',
        subtitulo: 'JP Sport Suspension / 03',
        descricao: 'Kadett GSi Conversível + Kit rosca Slim🔥 \nProjeto que além da exclusividade, deu aquele tapa a mais no visual!',
        fotos: [
            './assets/img/Kadett-gsi/Kadett-01.jpeg',
            './assets/img/Kadett-gsi/Kadett-02.jpeg',
            './assets/img/Kadett-gsi/Kadett-03.jpeg',
            './assets/img/Kadett-gsi/Kadett-04.jpeg'
        ]
    },
    'saveiro-summer': {
        titulo: 'Volkswagen Saveiro Summer',
        subtitulo: 'JP Sport Suspension / 04',
        descricao: 'Se naquela época já era presença, imagina agora! \nVolkswagen Saveiro Summer + Kit rosca Slim',
        fotos: [
            './assets/img/Saveiro-summer/Saveiro-01.jpeg',
            './assets/img/Saveiro-summer/Saveiro-02.jpeg',
            './assets/img/Saveiro-summer/Saveiro-03.jpeg',
            './assets/img/Saveiro-summer/Saveiro-04.jpeg',
            './assets/img/Saveiro-summer/Saveiro-05.jpeg',
            './assets/img/Saveiro-summer/Saveiro-06.jpeg',
            './assets/img/Saveiro-summer/Saveiro-07.jpeg',
            './assets/img/Saveiro-summer/Saveiro-08.jpeg',
            './assets/img/Saveiro-summer/Saveiro-09.jpeg',
            './assets/img/Saveiro-summer/Saveiro-10.jpeg'
        ]
    },
    'hilux-srx': {
        titulo: 'Toyota Hilux SRX',
        subtitulo: 'JP Sport Suspension / 05',
        descricao: 'Dar uma olhada neste projeto \nToyota Hilux 50ᵗʰ Anniversary com o nosso Kit Lift instalado!',
        fotos: [
            './assets/img/Hilux-srx/Hilux-01.jpeg',
            './assets/img/Hilux-srx/Hilux-02.jpeg',
            './assets/img/Hilux-srx/Hilux-03.jpeg',
            './assets/img/Hilux-srx/Hilux-04.jpeg',
            './assets/img/Hilux-srx/Hilux-05.jpeg',
            './assets/img/Hilux-srx/Hilux-06.jpeg',
            './assets/img/Hilux-srx/Hilux-07.jpeg'
        ]
    },
    'troller-t4': {
        titulo: 'Troller T-4',
        subtitulo: 'JP Sport Suspension / 06',
        descricao: '“Nem só de baixar vive o homem”Um serviço q tornou-se o “queridinho” da nossa oficina foi o Pneumatic System, utilizado em veículos off road e ideal para calibragens de pneus fora de estrada nosso kit contém várias configurações de montagem sempre o deixando automático, prático e funcional na medida do seu orçamento. Utilizando 1 compressor DXC Dual e 1 bico de abastecimento na parte traseira do veículo temos o T4 que hj deixa um brilho a mais no nosso feed!!!',
        fotos: [
            './assets/img/Troller/Troller-03.jpeg',
            './assets/img/Troller/Troller-02.jpeg',
            './assets/img/Troller/Troller-01.jpeg',
            './assets/img/Troller/Troller-04.jpeg',
            './assets/img/Troller/Troller-05.jpeg',
            './assets/img/Troller/Troller-06.jpeg',
            './assets/img/Troller/Troller-07.jpeg'
        ]
    },
    'meca-c200': {
        titulo: 'Mercedes-Benz C200',
        subtitulo: 'JP Sport Suspension / 07',
        descricao: 'Aos amantes e entusiastas eu lhes apresento essa linda Alemã com um toque de bom gosto, elegância e esportividade!!!\n Meca C200 do meu parça @jeferson.rrocha hj conta c rodas 20” réplicas das originais da @_motorcrazy Raw Wheels e um Kit Air Ride Sensor da @castorsuspensoes c bolsas especiais e mangueiras prensadas. Desenvolvido de um modo q não ocupasse espaço no porta malas, foi feito uma instalação simples e clean no espaço inferior do porta malas (abaixo da tampa) onde comportou 2 compressores dxc 585xc, cilindro de alumínio, filtro de alta performance, bloco Air ride sensor e alocação das mangueiras e cabos dos sensores de posição…',
        fotos: [
            './assets/img/Mercedes-c200/Meca-01.jpeg',
            './assets/img/Mercedes-c200/Meca-02.jpeg',
            './assets/img/Mercedes-c200/Meca-03.jpeg',
            './assets/img/Mercedes-c200/Meca-04.jpeg',
            './assets/img/Mercedes-c200/Meca-05.jpeg',
            './assets/img/Mercedes-c200/Meca-06.jpeg',
            './assets/img/Mercedes-c200/Meca-07.jpeg',
            './assets/img/Mercedes-c200/Meca-08.jpeg',
            './assets/img/Mercedes-c200/Meca-09.jpeg',
            './assets/img/Mercedes-c200/Meca-10.jpeg'
        ]
    },
    'cruze': {
        titulo: 'Chevrolet Cruze',
        subtitulo: 'JP Sport Suspension / 08',
        descricao: 'Aquele projeto de dar tapa na cara! \nCruze que montamos com um kit de suspensão a ar para dar aquele talento maldoso na altura!',
        fotos: [
            './assets/img/Cruze/Cruze-01.jpeg',
            './assets/img/Cruze/Cruze-02.jpeg',
            './assets/img/Cruze/Cruze-03.jpeg',
            './assets/img/Cruze/Cruze-04.jpeg',
            './assets/img/Cruze/Cruze-05.jpeg',
            './assets/img/Cruze/Cruze-06.jpeg',
            './assets/img/Cruze/Cruze-07.jpeg'
        ]
    },
    'bonanza': {
        titulo: 'Chevrolet Bonanza',
        subtitulo: 'JP Sport Suspension / 09',
        descricao: 'Hoje viemos com essa pérola… Chevrolet Bonanza De Luxe!!! Banheirona recebeu um kit Ar Sensor Master @castorsuspensoes com sistema de alívio de compressores, bolsas especiais, bigtank e aquele nosso velho cuidado em esconder tudo e deixar o sistema prático e funcional… Rodas 15x10 na dianteira e 15x12 na traseira deram trabalho para fazermos os suportes para q o carro limitasse antes de encostar pneus no para-lamas…',
        fotos: [
            './assets/img/Bonanza/Bonanza-01.jpeg',
            './assets/img/Bonanza/Bonanza-02.jpeg',
            './assets/img/Bonanza/Bonanza-03.jpeg',
            './assets/img/Bonanza/Bonanza-04.jpeg',
            './assets/img/Bonanza/Bonanza-05.jpeg',
            './assets/img/Bonanza/Bonanza-06.jpeg',
            './assets/img/Bonanza/Bonanza-07.jpeg',
            './assets/img/Bonanza/Bonanza-08.jpeg',
            './assets/img/Bonanza/Bonanza-09.jpeg',
            './assets/img/Bonanza/Bonanza-10.jpeg',
        ]
    },
    'corolla': {
        titulo: 'Toyota Corolla',
        subtitulo: 'JP Sport Suspension / 10',
        descricao: 'Corolla usando nosso Kit Rosca Slim!!! Calçado nas @volcanowheels Atlanta aro 20" c pneus 225/35/20!',
        fotos: [
            './assets/img/Corolla/Corolla-01.jpeg',
            './assets/img/Corolla/Corolla-02.jpeg',
            './assets/img/Corolla/Corolla-03.jpeg',
            './assets/img/Corolla/Corolla-04.jpeg',
            './assets/img/Corolla/Corolla-05.jpeg',
            './assets/img/Corolla/Corolla-06.jpeg',
            './assets/img/Corolla/Corolla-07.jpeg'
        ]
    },
    'fiat-uno': {
        titulo: 'Fiat Uno',
        subtitulo: 'JP Sport Suspension / 11',
        descricao: 'Se liga no Uno que instalamos um kit Ar da @castorsuspensoes e recebeu rodas Work Equip 15x8 Projetinho diferente seguindo a pegada Stance!',
        fotos: [
            './assets/img/Fiat-uno/Uno-01.jpeg',
            './assets/img/Fiat-uno/Uno-02.jpeg',
            './assets/img/Fiat-uno/Uno-03.jpeg',
            './assets/img/Fiat-uno/Uno-04.jpeg',
            './assets/img/Fiat-uno/Uno-05.jpeg',
            './assets/img/Fiat-uno/Uno-06.jpeg',
            './assets/img/Fiat-uno/Uno-07.jpeg',
            './assets/img/Fiat-uno/Uno-08.jpeg',
            './assets/img/Fiat-uno/Uno-09.jpeg',
            './assets/img/Fiat-uno/Uno-10.jpeg',
        ]
    },
    'vectra': {
        titulo: 'Chevrolet Vectra',
        subtitulo: 'JP Sport Suspension / 12',
        descricao: 'Quem disse q não se turbina carro c Susp a Ar??? Vectra Expression usando kit Air Ride Sensor da @castorsuspensoes logo em seguida foi pra @westcarpreparacoes nas mãos do grande @ricardoraz e elétrica aos cuidados do Magno da @power.electric.systems !!',
        fotos: [
            './assets/img/Vectra/Vectra-01.jpeg',
            './assets/img/Vectra/Vectra-02.jpeg',
            './assets/img/Vectra/Vectra-03.jpeg',
            './assets/img/Vectra/Vectra-04.jpeg',
            './assets/img/Vectra/Vectra-05.jpeg',
            './assets/img/Vectra/Vectra-06.jpeg',
            './assets/img/Vectra/Vectra-07.jpeg',
            './assets/img/Vectra/Vectra-08.jpeg',
            './assets/img/Vectra/Vectra-09.jpeg'
        ]
    },
    'up': {
        titulo: 'Volkswagem Up!',
        subtitulo: 'JP Sport Suspension / 13',
        descricao: 'Volkswagen Up usando suspensão a ar by @castorsuspensoes!!! Calçado nas @gisa.wheels aro 17" c/ pneus 195/40/17!',
        fotos: [
            './assets/img/Up/Up-01.jpeg',
            './assets/img/Up/Up-02.jpeg',
            './assets/img/Up/Up-03.jpeg',
            './assets/img/Up/Up-04.jpeg',
            './assets/img/Up/Up-05.jpeg',
            './assets/img/Up/Up-06.jpeg',
            './assets/img/Up/Up-07.jpeg',
            './assets/img/Up/Up-08.jpeg'
        ]
    },
    'f-250': {
        titulo: 'Ford F-250',
        subtitulo: 'JP Sport Suspension / 14',
        descricao: 'F250 com sistema de inversão de pivôs e feixes de mola, trava de pivôs e pinos de regulagem de cambagem feitos sob medida!!!! Tudo acertadinho para chegar nessa altura sem perder quase nada de conforto… Virou uma Pampa bombada!!! Kkkkkkkk',
        fotos: [
            './assets/img/F-250/Ford-01.jpeg',
            './assets/img/F-250/Ford-02.jpeg',
            './assets/img/F-250/Ford-03.jpeg',
            './assets/img/F-250/Ford-04.jpeg',
            './assets/img/F-250/Ford-05.jpeg',
            './assets/img/F-250/Ford-06.jpeg',
            './assets/img/F-250/Ford-07.jpeg',
            './assets/img/F-250/Ford-08.jpeg',
            './assets/img/F-250/Ford-09.jpeg',
            './assets/img/F-250/Ford-10.jpeg'
        ]
    },
    'virtus': {
        titulo: 'Volkswagen Virtus',
        subtitulo: 'JP Sport Suspension / 15',
        descricao: 'Projeto diretamente do forno pra vocês! Virtus montado na suspensão a ar e calçado nas aro 20”.',
        fotos: [
            './assets/img/Virtus/04.jpeg',
            './assets/img/Virtus/02.jpeg',
            './assets/img/Virtus/03.jpeg',
            './assets/img/Virtus/01.jpeg',
            './assets/img/Virtus/05.jpeg',
            './assets/img/Virtus/06.jpeg',
            './assets/img/Virtus/07.jpeg',
            './assets/img/Virtus/08.jpeg'
        ]
    }
}

const modal = document.getElementById('projectModal')
const closeModalBtn = document.getElementById('closeModal')
const prevBtn = document.getElementById('prevPhoto')
const nextBtn = document.getElementById('nextPhoto')
const modalActiveImg = document.getElementById('modalActiveImg')
const modalTitle = document.getElementById('modalTitle')
const modalSubtitle = document.getElementById('modalSubtitle')
const modalDesc = document.getElementById('modalDesc')
const modalCounter = document.getElementById('modalCounter')
const toggleDescBtn = document.getElementById('toggleDescBtn')
const modalThumbnails = document.getElementById('modalThumbnails')
const modalWhatsappBtn = document.getElementById('modalWhatsappBtn')

let fotosAtuais = []
let indiceAtual = 0
let touchStartX = 0
let isZoomed = false
let zoomX = 0
let zoomY = 0
let isDraggingZoom = false
let dragStartX = 0
let dragStartY = 0
let lastTapTime = 0

function resetarZoom() {
    isZoomed = false
    zoomX = 0
    zoomY = 0
    isDraggingZoom = false
    if (modalActiveImg) {
        modalActiveImg.classList.remove('zoomed')
        modalActiveImg.style.transform = 'scale(1) translate(0px, 0px)'
    }
}

function alternarZoom(clientX, clientY) {
    if (!modalActiveImg) return

    if (!isZoomed) {
        isZoomed = true
        modalActiveImg.classList.add('zoomed')

        // Centraliza o zoom próximo de onde o usuário clicou/tocou
        const rect = modalActiveImg.getBoundingClientRect()
        const offsetX = (rect.width / 2 - (clientX - rect.left)) * 0.6
        const offsetY = (rect.height / 2 - (clientY - rect.top)) * 0.6

        zoomX = offsetX
        zoomY = offsetY
        modalActiveImg.style.transform = `scale(1.8) translate(${zoomX}px, ${zoomY}px)`
    } else {
        resetarZoom()
    }
}

if (modalActiveImg) {
    // Clique no desktop para dar/tirar zoom (ignora se acabou de arrastar)
    let moveuMouse = false

    modalActiveImg.addEventListener('mousedown', (e) => {
        moveuMouse = false
        if (!isZoomed) return
        e.preventDefault()
        isDraggingZoom = true
        dragStartX = e.clientX - zoomX * 1.8
        dragStartY = e.clientY - zoomY * 1.8
        modalActiveImg.style.transition = 'none'
    })

    window.addEventListener('mousemove', (e) => {
        if (!isDraggingZoom) return
        moveuMouse = true
        zoomX = (e.clientX - dragStartX) / 1.8
        zoomY = (e.clientY - dragStartY) / 1.8
        modalActiveImg.style.transform = `scale(1.8) translate(${zoomX}px, ${zoomY}px)`
    })

    window.addEventListener('mouseup', () => {
        if (isDraggingZoom) {
            isDraggingZoom = false
            modalActiveImg.style.transition = 'transform 0.25s ease'
        }
    })

    modalActiveImg.addEventListener('click', (e) => {
        e.stopPropagation()
        if (moveuMouse) return
        alternarZoom(e.clientX, e.clientY)
    })

    // Toque duplo e arraste no celular
    modalActiveImg.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
            const now = Date.now()
            if (now - lastTapTime < 300) {
                e.preventDefault()
                alternarZoom(e.touches[0].clientX, e.touches[0].clientY)
                lastTapTime = 0
                return
            }
            lastTapTime = now

            if (isZoomed) {
                isDraggingZoom = true
                dragStartX = e.touches[0].clientX - zoomX * 1.8
                dragStartY = e.touches[0].clientY - zoomY * 1.8
                modalActiveImg.style.transition = 'none'
            }
        }
    }, { passive: false })

    modalActiveImg.addEventListener('touchmove', (e) => {
        if (!isZoomed || !isDraggingZoom || e.touches.length !== 1) return
        e.preventDefault()
        zoomX = (e.touches[0].clientX - dragStartX) / 1.8
        zoomY = (e.touches[0].clientY - dragStartY) / 1.8
        modalActiveImg.style.transform = `scale(1.8) translate(${zoomX}px, ${zoomY}px)`
    }, { passive: false })

    modalActiveImg.addEventListener('touchend', () => {
        isDraggingZoom = false
        modalActiveImg.style.transition = 'transform 0.25s ease'
    })
}


function preCarregarFotosVizinhas() {
    if (fotosAtuais.length <= 1) return

    const proxIndice = (indiceAtual + 1) % fotosAtuais.length
    const antIndice = (indiceAtual - 1 + fotosAtuais.length) % fotosAtuais.length

    const imgProx = new Image()
    imgProx.src = fotosAtuais[proxIndice]

    const imgAnt = new Image()
    imgAnt.src = fotosAtuais[antIndice]
}

function renderizarMiniaturas() {
    if (!modalThumbnails) return
    modalThumbnails.innerHTML = ''

    fotosAtuais.forEach((src, index) => {
        const thumb = document.createElement('img')
        thumb.src = src
        thumb.alt = `Miniatura ${index + 1}`
        thumb.classList.add('modal-thumb')
        if (index === indiceAtual) thumb.classList.add('active')

        thumb.addEventListener('click', (e) => {
            e.stopPropagation()
            indiceAtual = index
            atualizarFotoModal()
        })

        modalThumbnails.appendChild(thumb)
    })
}

function atualizarFotoModal() {
    resetarZoom()
    if (fotosAtuais.length === 0) return

    // Reinicia animação suave a cada troca de foto
    modalActiveImg.style.opacity = '0'
    modalActiveImg.style.animation = 'none'

    modalActiveImg.onload = () => {
        modalActiveImg.style.opacity = ''
        modalActiveImg.style.animation = 'fadeImg 0.25s ease'
        preCarregarFotosVizinhas()
    }

    modalActiveImg.src = fotosAtuais[indiceAtual]
    modalCounter.textContent = `${indiceAtual + 1} / ${fotosAtuais.length}`

    if (modalThumbnails) {
        const thumbs = modalThumbnails.querySelectorAll('.modal-thumb')
        thumbs.forEach((thumb, i) => {
            thumb.classList.toggle('active', i === indiceAtual)
            if (i === indiceAtual) {
                thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
            }
        })
    }
}

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', (e) => {
        e.preventDefault()

        const projetokey = card.getAttribute('data-projeto')
        const dados = projectData[projetokey]

        if (dados) {
            modalTitle.textContent = dados.titulo
            modalSubtitle.textContent = dados.subtitulo
            modalDesc.textContent = dados.descricao

            if (modalWhatsappBtn) {

                const numeroWhatsapp = '558587732407'
                const mensagem = `Olá JP Sport Suspension! Vi o projeto *${dados.titulo}* no site e gostaria de fazer um orçamento parecido.`
                modalWhatsappBtn.href = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensagem)}`
            }

            modalDesc.classList.remove('expanded')
            if (toggleDescBtn) {
                toggleDescBtn.textContent = 'Ver mais...'
                toggleDescBtn.style.display = 'none'
            }

            fotosAtuais = dados.fotos
            indiceAtual = 0
            renderizarMiniaturas()
            atualizarFotoModal()

            modal.classList.add('active')
            document.body.style.overflow = 'hidden'

            if (toggleDescBtn && modalDesc.scrollHeight > modalDesc.clientHeight) {
                toggleDescBtn.style.display = 'inline-block'
            }
        }
    })
})

function proximaFoto() {
    if (fotosAtuais.length === 0) return
    indiceAtual = (indiceAtual + 1) % fotosAtuais.length
    atualizarFotoModal()
}

function fotoAnterior() {
    if (fotosAtuais.length === 0) return
    indiceAtual = (indiceAtual - 1 + fotosAtuais.length) % fotosAtuais.length
    atualizarFotoModal()
}

function fecharModal() {
    resetarZoom()
    modal.classList.remove('active')
    document.body.style.overflow = 'auto'
}

if (nextBtn) nextBtn.addEventListener('click', proximaFoto)
if (prevBtn) prevBtn.addEventListener('click', fotoAnterior)
if (closeModalBtn) closeModalBtn.addEventListener('click', fecharModal)

// Fecha ao clicar no fundo escuro fora da foto
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('modal-stage')) {
            fecharModal()
        }
    })

    let touchStartY = 0

    modal.addEventListener('touchstart', (e) => {
        if (isZoomed) return
        if (e.target.closest('.modal-info-corner')) return
        if (e.target.closest('.modal-thumbnails')) return
        touchStartX = e.changedTouches[0].screenX
        touchStartY = e.changedTouches[0].screenY
    }, { passive: true })

    modal.addEventListener('touchend', (e) => {
        if (e.target.closest('.modal-info-corner')) return
        if (e.target.closest('.modal-thumbnails')) return

        const touchEndX = e.changedTouches[0].screenX
        const touchEndY = e.changedTouches[0].screenY

        const diffX = touchStartX - touchEndX
        const diffY = touchStartY - touchEndY

        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
            if (diffX > 0) {
                proximaFoto()
            } else {
                fotoAnterior()
            }
        }
    }, { passive: true })
}

if (toggleDescBtn) {
    toggleDescBtn.addEventListener('click', (e) => {
        e.stopPropagation()
        const isExpanded = modalDesc.classList.toggle('expanded')
        toggleDescBtn.textContent = isExpanded ? 'Ver menos' : 'Ver mais...'
    })
}

// Navegação pelo teclado (ESC, seta direita, seta esquerda)
document.addEventListener('keydown', (e) => {
    if (!modal || !modal.classList.contains('active')) return

    if (e.key === 'Escape') fecharModal()
    if (e.key === 'ArrowRight') proximaFoto()
    if (e.key === 'ArrowLeft') fotoAnterior()
})

//Animação de destaque automático nos links do menu ao rolar a página (ScrollSpy)
const navLinks = document.querySelectorAll('.link-header')
const sections = Array.from(navLinks)
    .map(link => {
        const href = link.getAttribute('href')
        return href && href.startsWith('#') ? document.querySelector(href) : null
    })
    .filter(Boolean)

function atualizarMenuAtivo() {
    const scrollPos = window.scrollY + 150 // Compensação da altura do header fixo

    sections.forEach(section => {
        const top = section.offsetTop
        const height = section.offsetHeight
        const id = section.getAttribute('id')

        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach(link => {
                link.classList.remove('active')
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active')
                }
            })
        }
    })
}

window.addEventListener('scroll', atualizarMenuAtivo)
window.addEventListener('load', atualizarMenuAtivo)

//Atualização automática do ano do copywriter
document.getElementById('ano-atual').textContent = new Date().getFullYear();

//Indicador "Aberto / Fechado" em tempo real
// Indicador "Aberto agora / Fechado" em tempo real (Horário de Fortaleza)
function atualizarStatusOficina() {
    const statusBadge = document.getElementById('statusOficina')
    const statusTexto = document.getElementById('statusTexto')
    if (!statusBadge || !statusTexto) return

    // Obtém data e hora atual no fuso de Fortaleza
    const agora = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Fortaleza' }))
    const diaSemana = agora.getDay() // 0 = Domingo, 1 = Segunda ... 6 = Sábado
    const hora = agora.getHours()
    const minutos = agora.getMinutes()
    const horarioAtual = hora + minutos / 60

    let estaAberto = false

    // Segunda (1) a Sexta (5): 08:00 às 18:00
    if (diaSemana >= 1 && diaSemana <= 5) {
        if (horarioAtual >= 8 && horarioAtual < 18) {
            estaAberto = true
        }
    }
    // Sábado (6): 08:00 às 12:00
    else if (diaSemana === 6) {
        if (horarioAtual >= 9 && horarioAtual < 12) {
            estaAberto = true
        }
    }

    statusBadge.classList.remove('aberto', 'fechado')

    if (estaAberto) {
        statusBadge.classList.add('aberto')
        statusTexto.textContent = 'Aberto agora'
    } else {
        statusBadge.classList.add('fechado')
        statusTexto.textContent = 'Fechado no momento'
    }
}

atualizarStatusOficina()
// Atualiza automaticamente a cada 1 minuto caso o cliente deixe a página aberta
setInterval(atualizarStatusOficina, 60000)

// Copia o endereço na section contact
function ativarBotaoCopiar(btnId, textId, origemId, mensagemCopiado) {
    const btn = document.getElementById(btnId)
    const label = document.getElementById(textId)
    const origem = document.getElementById(origemId)
    if (!btn || !label || !origem) return

    btn.addEventListener('click', () => {
        const texto = origem.textContent.trim()

        navigator.clipboard.writeText(texto).then(() => {
            const textoOriginal = label.textContent
            label.textContent = mensagemCopiado
            btn.classList.add('copied')

            setTimeout(() => {
                label.textContent = textoOriginal
                btn.classList.remove('copied')
            }, 2500)
        })
    })
}

ativarBotaoCopiar('copyAddressBtn', 'copyAddressText', 'enderecoTexto', 'Endereço copiado!')
ativarBotaoCopiar('copyPhoneBtn', 'copyPhoneText', 'telefoneTexto', 'Copiado!')

