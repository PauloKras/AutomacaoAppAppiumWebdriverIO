import BasePage from './BasePage.js';

class SwipePage extends BasePage {
    get screenTitle() {
        return $('//android.widget.TextView[@text="Swipe horizontal"]');
    }

    get carousel() {
        return $("//android.view.ViewGroup[@resource-id=\"Carousel\"]");
    }

    get firstCard() {
        return $('~card');
    }

    async open() {
        await $('~Swipe').click();
        await this.screenTitle.waitForDisplayed({ timeout: 10000 });
        console.log("Página de Swipe horizontal está visível.");
    }
/*
    async performHorizontalSwipe(direction = 'left') {
        console.log("Esperando o carrossel ser exibido antes de performar o swipe.");
        await this.carousel.waitForDisplayed({ timeout: 10000 });
        console.log("Carrossel está visível. Obtendo coordenadas para o swipe.");
        const carouselElement = await this.carousel;
        const location = await carouselElement.getLocation();
        const size = await carouselElement.getSize();

        const startX = location.x + size.width / 2;
        const startY = location.y + size.height / 2;

        let endX;
        if (direction === 'left') {
            endX = location.x + (size.width * 0.05); // Swipe para a esquerda (25% do início)
        } else if (direction === 'right') {
            endX = location.x + (size.width * 0.75); // Swipe para a direita (75% do início)
        } else {
            throw new Error('Direção de swipe inválida. Use \'left\' ou \'right\'.');
        }

        console.log(`Realizando swipe horizontal para ${direction} de X: ${startX}, Y: ${startY} para X: ${endX}, Y: ${startY}`);
        await driver.performActions([
            {
                type: 'pointer',
                id: 'finger1',
                parameters: { pointerType: 'touch' },
                actions: [
                    { type: 'pointerMove', duration: 0, x: startX, y: startY },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pause', duration: 100 },
                    { type: 'pointerMove', duration: 1000, x: endX, y: startY },
                    { type: 'pointerUp', button: 0 },
                ],
            },
        ]);
        console.log('Swipe horizontal concluído.');
    }
*/
async performHorizontalSwipe(direction = 'left') {

    await this.carousel.waitForDisplayed({
        timeout: 10000
    });

    const carousel = await this.carousel;

    console.log(`Iniciando swipe para ${direction}`);

    await driver.execute('mobile: swipeGesture', {
        elementId: carousel.elementId,
        direction: direction,
        percent: 0.70,
        speed: 800
    });
    await driver.pause(1000);
    console.log(`Swipe para ${direction} concluído.`);
}




    getCardText(text) {
    return $(`//android.widget.TextView[@text="${text}"]`);
}
/*
    async isCardTextDisplayed(text) {
        const element = await this.getCardText(text);
        return element.waitForDisplayed({ timeout: 10000 });
    }*/



async isCardTextDisplayed(text) {
    const element = await this.getCardText(text);
    const exists = await element.isExisting();
    if (!exists) {
        return false;
    }
    const displayed = await element.isDisplayed();
    return displayed;
}







}

export default new SwipePage();
