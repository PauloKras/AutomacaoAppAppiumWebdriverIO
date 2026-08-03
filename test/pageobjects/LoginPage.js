import BasePage from "./BasePage.js";

/**
 * Classe que representa a página de login do aplicativo.
 */
class LoginPage extends BasePage {

    /**
     * Definição dos seletores de elementos da página de login.
     */
    get usernameInput () {
        return $("~input-email");
    }

    get passwordInput () {
        return $("~input-password");
    }

    get loginButton () {
        return $("~button-LOGIN");
    }

    get errorMessage () {
        // Exemplo de seletor para mensagem de erro (se houver).
        //return $("//android.widget.TextView[@text=\"Username and password do not match any user in this service.\"]"); // Exemplo de XPath
    }

    get emailErrorMessage () {
        return $("//android.widget.TextView[@text=\"Please enter a valid email address\"]");
    }

    get passwordErrorMessage () {
        return $("//android.widget.TextView[@text=\"Please enter at least 8 characters\"]");
    }

    get successTitle () {
        return $("android=new UiSelector().resourceId(\"com.wdiodemoapp:id/alert_title\")");
    }

    get successMessage () {
        return $("android=new UiSelector().resourceId(\"android:id/message\")");
    }

    get okButton () {
        return $("android=new UiSelector().resourceId(\"android:id/button1\")");
    }

    /**
     * Método para realizar o login.
     * @param {string} username O nome de usuário.
     * @param {string} password A senha.
     */
    async login (username, password) {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.loginButton.click();
    }

    /**
     * Verifica se a mensagem de erro de login é exibida.
     * @returns {Promise<boolean>} Verdadeiro se a mensagem de erro for exibida, falso caso contrário.
     */
    async isErrorMessageDisplayed () {
        return this.errorMessage.isDisplayed();
    }

    /**
     * Fecha a mensagem de sucesso clicando no botão OK.
     */
    async closeSuccessMessage () {
        await this.okButton.click();
    }

    /**
     * Sobrescreve o método open da BasePage se a LoginPage tiver uma forma específica de ser acessada.
     * Neste caso, para mobile, pode ser apenas garantir que o app esteja aberto na tela de login.
     */
    async open () {
        await super.open(); // Chama o open da BasePage para ativar o app
        await super.navigateToLoginScreen(); // Navega para a tela de login
        await this.usernameInput.waitForDisplayed({ timeout: 10000 });
    }
}

export default new LoginPage();
