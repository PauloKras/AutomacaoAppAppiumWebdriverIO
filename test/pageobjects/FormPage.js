import BasePage from "./BasePage.js";

/**
 * Classe que representa a página de formulários do aplicativo.
 */
class FormPage extends BasePage {

    /**
     * Definição dos seletores de elementos da página de formulário.
     */
    get inputField () {
        return $("~text-input");
    }
    get typedMessage () {
        return $("~input-text-result");
    }
    get switchElement () {
        return $("~switch");
    }
    get switchText () {
        return $("~switch-text"); // Texto ao lado do switch
    }
    get dropdown () {
        return $("//android.widget.TextView[@resource-id=\"dropdown-chevron\"]");
    }
    // Seletores para as opções do dropdown
    get dropdownOptionWebdriverIO () {
        return $("//android.widget.TextView[@text=\"webdriver.io is awesome\"]");
    }
    get dropdownOptionAppium () {
        return $("//android.widget.TextView[@text=\"Appium is awesome\"]");
    }
    get dropdownOptionThisApp () {
        return $("//android.widget.TextView[@text=\"This app is awesome\"]");
    }
    get buttonActive () {
        return $("~button-Active");
    }
    get buttonInactive () {
       return $("~button-Inactive");
   }

   get alertTitle () {
       return $("//android.widget.TextView[@resource-id=\"com.wdiodemoapp:id/alert_title\"]");
   }

   get alertMessage () {
       return $("//android.widget.TextView[@resource-id=\"android:id/message\"]");
   }

   get alertButtonAskMeLater () {
       return $("~android:id/button3");
   }

   get alertButtonCancel () {
       return $("~android:id/button2");
   }

   get alertButtonOk () {
       return $("//android.widget.Button[@resource-id=\"android:id/button1\"]");
   }

   /**
    * Preenche o campo de Input Field.
     * @param {string} text O texto a ser digitado.
     */
    async fillInput (text) {
        await this.inputField.setValue(text);
    }
    /**
     * Alterna o estado do switch.
     */
    async toggleSwitch () {
        await this.switchElement.click();
    }

    /**
     * Seleciona uma opção no dropdown.
     * @param {string} optionText O texto da opção a ser selecionada.
     */
    async selectDropdownOption (optionText) {
       await this.dropdown.waitForDisplayed({ timeout: 3000 });
       console.log('Dropdown encontrado e visível. Clicando...');
       await this.dropdown.click(); // Abre o dropdown
       await $("//android.widget.CheckedTextView[@resource-id=\"android:id/text1\" and @text=\"" + optionText + "\"]").click();
   }

    /**
     * Clica no botão Active.
     */
    async clickActiveButton () {
        await this.buttonActive.click();
    }

    /**
     * Clica no botão Inactive.
     */
    async clickInactiveButton () {
       await this.buttonInactive.click();
   }

   /**
    * Valida o conteúdo do alerta e o fecha clicando em OK.
    * @param {string} expectedTitle O título esperado do alerta.
    * @param {string} expectedMessage A mensagem esperada do alerta.
    */
   async validateAndDismissActiveButtonAlert(expectedTitle, expectedMessage) {
       await this.alertTitle.waitForDisplayed({ timeout: 5000 });
       await expect(this.alertTitle).toHaveText(expectedTitle);
       await expect(this.alertMessage).toHaveText(expectedMessage);
       await this.alertButtonOk.waitForDisplayed({ timeout: 5000 });
       await this.alertButtonOk.click();
   }

   /**
    * Sobrescreve o método open da BasePage para navegar para a página de formulários.
     */
    async open () {
        await super.open(); // Ativa o aplicativo
        await super.navigateToFormScreen(); // Navega para a tela de formulário
        await this.inputField.waitForDisplayed({ timeout: 10000 }); // Espera por um elemento da FormPage
    }
}

export default new FormPage();
