import FormPage from "../pageobjects/FormPage.js";
describe("Cenários de Teste da Página de Formulário", () => {

    beforeEach(async () => {
        await FormPage.open(); // Ativa o aplicativo e navega para a tela de formulário
    });

    it("Deve preencher o campo de input e verificar o texto digitado", async () => {
        const inputText = "Meu primeiro formulário";
        await FormPage.fillInput(inputText);
        await expect(FormPage.typedMessage).toHaveText(inputText);
    });

    it("Deve alternar o switch e verificar o texto", async () => {
        await FormPage.toggleSwitch();
        await expect(FormPage.switchText).toHaveText("Click to turn the switch OFF");
        await browser.pause(1000);
        await FormPage.toggleSwitch(); // Alterna de volta
        await expect(FormPage.switchText).toHaveText("Click to turn the switch ON");
    });

    it("Deve selecionar uma opção no dropdown", async () => {
        const option = "Appium is awesome";
        await FormPage.selectDropdownOption(option);
        await expect($('//android.view.ViewGroup[@content-desc="Dropdown"]//android.widget.EditText[@resource-id="text_input"]')).toHaveText(option);   
    });

    it("Deve validar o alerta do botão Active e fechá-lo", async () => {
        await FormPage.clickActiveButton();
        await FormPage.validateAndDismissActiveButtonAlert("This button is", "This button is active");
    });

    it("Deve verificar os botões Active e Inactive", async () => {
        await expect(FormPage.buttonInactive).toBeExisting();
        await expect(FormPage.buttonActive).toBeExisting();
    });
});
