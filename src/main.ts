function userGridSize(): Promise<number> {
    return new Promise((resolve) => {
        const prompt = document.querySelector('#prompt') as HTMLDivElement
        const newGridButton = document.querySelector('.new-grid-button') as HTMLButtonElement

        prompt.style.display = 'none'

        newGridButton.addEventListener('click', () => {
            prompt.style.display = 'flex'
        }, { once: true })

        prompt.addEventListener('click', (e) => {
            const target = e.target as HTMLButtonElement
            const choice = Number(target.dataset.choice)
            prompt.style.display = 'none'
            resolve(choice)
        }, { once: true })
    })
}

function createGrid(size: number) {
    const container = document.querySelector('.container') as HTMLDivElement
    for (let i = 0; i < size * size; i++) {
        const pixel = document.createElement('div')
        pixel.classList.add('pixel')
        pixel.dataset.index = i.toString()
        container.append(pixel)
    }
}
