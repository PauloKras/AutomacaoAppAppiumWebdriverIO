import SwipePage from "../pageobjects/SwipePage.js";

describe("Cenários de Teste da Página de Swipe", () => {

    beforeEach(async () => {
        await SwipePage.open();
    });
/*
    it("Deve navegar pelas opções de carousel horizontalmente", async () => {
        await expect(SwipePage.screenTitle).toBeExisting();

        // Verifica se o primeiro card está visível
        await expect(SwipePage.firstCard).toBeExisting();

        // Realiza o swipe para a esquerda algumas vezes para navegar pelos cards
        await SwipePage.performHorizontalSwipe("left");
        await driver.pause(1000); // Pausa para a animação do swipe
        
        await SwipePage.performHorizontalSwipe("left");
        await driver.pause(1000);

        // Você pode adicionar asserções aqui para verificar o conteúdo dos cards após o swipe
        // Por exemplo, verificar se um novo card se tornou visível ou o texto de um card específico.

        // Opcional: Swipe para a direita para voltar ou navegar em outra direção
        await SwipePage.performHorizontalSwipe("right");
        await driver.pause(1000);
    });
*//*
    it("Deve verificar a exibição de cards ao rolar a tela", async () => {
        const cardTexts = [
            "FULLY OPEN SOURCE",
            "GREAT COMMUNITY",
            "JS.FOUNDATION",
            "SUPPORT VIDEOS",
            "EXTENDABLE",
            "COMPATIBLE",
            // Adicione mais textos de cards conforme necessário
        ];

        for (let i = 0; i < cardTexts.length; i++) {
            const cardText = cardTexts[i];
            let cardFound = false;
            for (let attempt = 0; attempt < 2; attempt++) { // Tentar até 2 vezes
                try {
                    cardFound = await SwipePage.isCardTextDisplayed(cardText);
                    if (cardFound) {
                        console.log(` XXXXXXXXXXX O Card "${cardText}" está visível na tentativa ${attempt + 1}.`);
                        break; // Sai do loop de tentativas se o card for encontrado
                    }
                } catch (error) {
                    console.log(`Card "${cardText}" não visível na tentativa ${attempt + 1}.`);
                }

                if (!cardFound && i < cardTexts.length - 1) {
                    console.log(`[swipe.e2e.js] Iniciando tentativa de swipe para o card "${cardText}".`);
                    await SwipePage.performHorizontalSwipe("left");
                    await driver.pause(1000); // Pequena pausa para a animação após o swipe
                    console.log(`[swipe.e2e.js] Swipe para o card "${cardText}" finalizado.`);
                }
            }

            expect(cardFound).toBe(true); // Garante que o teste falhe se o card não for encontrado
        }
    });
    */

it("Deve verificar a exibição de cards ao rolar a tela", async () => {

    const cardTexts = [
        "FULLY OPEN SOURCE",
        "GREAT COMMUNITY",
        "JS.FOUNDATION",
        "SUPPORT VIDEOS",
        "EXTENDABLE",
        "COMPATIBLE",
    ];
    for (const cardText of cardTexts) {
        let cardFound = false;
        for (let attempt = 0; attempt < 10; attempt++) {
            console.log(
                `Procurando "${cardText}" - tentativa ${attempt + 1}`
            );
            cardFound =
                await SwipePage.isCardTextDisplayed(cardText);
            if (cardFound) {
                console.log(`Card "${cardText}" encontrado.`);
                break;
            }
            if (attempt < 4) {
                console.log(
                    `Card "${cardText}" não encontrado. Fazendo swipe.`
                );
                await SwipePage.performHorizontalSwipe("left");
            }
        }
        expect(cardFound).toBe(true);
    }
});

});
