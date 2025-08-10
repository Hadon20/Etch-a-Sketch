let currentColor = 'white'
let isDrawing = false

function userGridSize(): Promise<number | null> {
    return new Promise((resolve) => {
        const prompt = document.querySelector('#prompt') as HTMLDivElement
        const clickHandler = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            if (target instanceof HTMLButtonElement && target.dataset.choice) {
                resolve(Number(target.dataset.choice))
            } else if (target === prompt) {
                resolve(null)
            }
        }
        prompt.addEventListener('click', clickHandler, { once: true })
    })
}


function createGrid(size: number) {
    const container = document.querySelector('.container') as HTMLDivElement
    const containerSizeRem = 32
    const pixelSizeRem = containerSizeRem / size
    clearGrid(container)
    for (let i = 0; i < size * size; i++) {
        const pixel = document.createElement('div')
        pixel.classList.add('pixel')
        pixel.dataset.index = i.toString()
        pixel.style.width = `${pixelSizeRem}rem`
        pixel.style.height = `${pixelSizeRem}rem`
        pixel.style.flex = `0 0 ${pixelSizeRem}rem`
        container.append(pixel)
        paintPixel(pixel)
    }
}

function clearGrid(container: HTMLDivElement) {
    container.innerHTML = ''
}

function getColor() {
    const availableColors = document.querySelectorAll('.color')
    availableColors.forEach(color => {
        color.addEventListener('click', (e) => {
            const target = e.target as HTMLDivElement
            availableColors.forEach(c => c.classList.remove('active-color'))
            currentColor = target.classList[1]
            target.classList.add('active-color')
        })
    });
}


function paintPixel(pixel: HTMLDivElement) {
    pixel.addEventListener('mousedown', () => {
        isDrawing = true
        if (pixel.classList.length > 1) {
            pixel.classList.remove(pixel.classList[1])
        }
        pixel.classList.add(currentColor)
    })

    pixel.addEventListener('mouseover', () => {
        if (isDrawing) {
            if (pixel.classList.length > 1) {
                pixel.classList.remove(pixel.classList[1])
            }
            pixel.classList.add(currentColor)
        }
    })
}

function main() {
    const newGameButton = document.querySelector('.new-grid-button') as HTMLButtonElement
    const prompt = document.querySelector('#prompt') as HTMLDivElement
    prompt.style.display = 'none'
    window.addEventListener('mouseup', () => {
        isDrawing = false
    })

    createGrid(16)
    getColor()
    newGameButton.addEventListener('click', async () => {
        prompt.style.display = 'flex'
        const size = await userGridSize()
        if (size) {
            createGrid(size)
        }
        prompt.style.display = 'none'
    })
}

main()