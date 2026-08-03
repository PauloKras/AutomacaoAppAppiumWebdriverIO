import LoginPage from "../pageobjects/LoginPage.js";
describe("Cenários de Teste da Página de Login", () => {

    beforeEach(async () => {
        await LoginPage.open(); // Ativa o aplicativo e navega para a tela de login
    });

    it("Deve realizar login com sucesso com credenciais válidas", async () => {
        await LoginPage.login(process.env.TEST_USER, process.env.TEST_PASS);
        await expect(LoginPage.successTitle).toBeExisting();
        await expect(LoginPage.successTitle).toHaveText("Success");
        await expect(LoginPage.successMessage).toBeExisting();
        await expect(LoginPage.successMessage).toHaveText("You are logged in!");
        await LoginPage.okButton.click();
    });

    it("Não deve realizar login com credenciais inválidas", async () => {
        await LoginPage.login(process.env.TEST_USER_ERROR, process.env.TEST_PASS_ERROR);
        await expect(LoginPage.emailErrorMessage).toBeExisting();
        await expect(LoginPage.emailErrorMessage).toHaveText("Please enter a valid email address");
        await expect(LoginPage.passwordErrorMessage).toBeExisting();
        await expect(LoginPage.passwordErrorMessage).toHaveText("Please enter at least 8 characters");
    });
    
});
