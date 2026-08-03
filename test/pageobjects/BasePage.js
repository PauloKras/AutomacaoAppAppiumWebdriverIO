/**
 * Classe base que contém elementos e métodos comuns a todas as Page Objects.
 */
export default class BasePage {
    /**
     * Abre uma URL específica no navegador (útil para web, pode ser adaptado para mobile).
     * Para aplicativos mobile, este método pode ser usado para reiniciar o aplicativo ou navegar para uma tela inicial específica.
     * @param {string} path O caminho para navegar (opcional para mobile, pode ser ignorado ou usado para resetar/abrir o app).
     */
    async open (path) {
        // Para web: return browser.url(`https://the-internet.herokuapp.com/${path}`);
        // Para mobile: Podemos focar em garantir que o app esteja na tela inicial ou reiniciar.
        await driver.activateApp("com.wdiodemoapp"); // Exemplo: ativar o app (se já instalado)
        // Ou, se precisar, reiniciar o app para um estado limpo:
        // await driver.terminateApp("com.wdiodemoapp");
        // await driver.activateApp("com.wdiodemoapp");
    }

    /**
     * Aguarda até que um elemento esteja visível na tela.
     * @param {WebdriverIO.Element} element O elemento a ser aguardado.
     * @param {number} timeout O tempo limite em milissegundos.
     */
    async waitForElementAndClick(element, timeout = 10000) {
        await element.waitForDisplayed({ timeout: timeout });
        await element.click();
    }

    async waitForElementAndSetValue(element, value, timeout = 10000) {
        await element.waitForDisplayed({ timeout: timeout });
        await element.setValue(value);
    }

    async isElementDisplayed(element, timeout = 10000) {
        return element.isDisplayed({ timeout: timeout });
    }

    get loginNavLink () {
        // Seletor para o link 'Login' na barra de navegação inferior (baseado na imagem fornecida)
        return $("~Login");
    }

    async navigateToLoginScreen () {
        await this.loginNavLink.waitForDisplayed({ timeout: 10000 }); // Espera que o elemento esteja visível
        await this.loginNavLink.click();
        // Opcional: Adicionar uma espera para a tela de login ser carregada
        // await driver.waitUntil(async () => (await browser.getUrl()).includes("login"), { timeout: 10000 });
    }
    get formsNavLink () {
        // Seletor para o link 'Forms' na barra de navegação inferior
        return $("~Forms");
    }

    async navigateToFormScreen () {
        await this.formsNavLink.waitForDisplayed({ timeout: 10000 });
        await this.formsNavLink.click();
    }
}
