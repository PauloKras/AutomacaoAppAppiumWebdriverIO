# Projeto de Automação WebdriverIO para Carrefour App

Este projeto contém testes de automação para um aplicativo móvel utilizando WebdriverIO com Appium e o padrão Page Object Model (POM).

## Pré-requisitos

Antes de começar, certifique-se de ter o seguinte instalado:

*   **Node.js** (versão LTS recomendada)
*   **npm** (gerenciador de pacotes do Node.js)
*   **Java Development Kit (JDK)**
*   **Android SDK** (incluindo ADB e ferramentas de plataforma)
*   **Appium Server** (`npm install -g appium@3.0.0-rc.2`)
*   **Appium Driver UiAutomator2** (`appium driver install uiautomator2`)
*   **Android Studio** (para gerenciar emuladores/dispositivos AVD)
*   **Appium Inspector** (para inspecionar elementos da UI)

## Configuração do Projeto

1.  **Clone este repositório**:
    ```bash
    git clone <URL_DO_SEU_REPOSITÓRIO>
    cd CarrefourApp
    ```
2.  **Instale as dependências do projeto**:
    ```bash
    npm install
    ```

## Estrutura do Projeto

*   `App/`: Contém os arquivos APK do aplicativo a ser testado.
*   `test/specs/`: Contém os arquivos de teste end-to-end.
    *   [`login.e2e.js`](test/specs/login.e2e.js): Exemplo de teste para a página de login.
*   `test/pageobjects/`: Contém as classes Page Object que representam as páginas do aplicativo.
    *   [`BasePage.js`](test/pageobjects/BasePage.js): Classe base com métodos e elementos comuns.
    *   [`LoginPage.js`](test/pageobjects/LoginPage.js): Page Object específica para a página de login.
*   [`wdio.conf.js`](wdio.conf.js): Arquivo de configuração principal do WebdriverIO.
*   [`package.json`](package.json): Gerencia as dependências do projeto e scripts.

## Como Rodar os Testes

Para executar os testes, siga os passos abaixo:

1.  **Inicie um Emulador Android ou conecte um Dispositivo Físico:**
    *   Abra o Android Studio e inicie um AVD (Android Virtual Device) ou conecte seu dispositivo Android com a depuração USB ativada. Certifique-se de que o dispositivo esteja visível via `adb devices`.

2.  **Inicie o Servidor Appium (em um terminal separado):**
    ```bash
    appium --base-path /wd/hub --address localhost --port 4723
    ```
    *   Mantenha este terminal aberto e o Appium Server em execução durante todo o processo de teste.

3.  **Execute os Testes WebdriverIO (em outro terminal):**
    ```bash
    npm run wdio
    ```

## Inspecionando Elementos com Appium Inspector

Para criar e manter seus Page Objects, você precisará inspecionar os elementos da UI do seu aplicativo. Use o **Appium Inspector** para isso:

1.  **Baixe e abra o Appium Inspector**.
2.  **Configure as capacidades** no Appium Inspector para se conectar ao seu Appium Server em execução e ao seu APK. Use as seguintes capacidades como base (as mesmas do [`wdio.conf.js`](wdio.conf.js)):
    ```json
    {
      "platformName": "Android",
      "appium:deviceName": "emulator-5554", // Ou o nome do seu emulador/dispositivo
      "appium:automationName": "UiAutomator2",
      "appium:app": "D:/Workspace teste/CarrefourApp/App/android.wdio.native.app.v2.2.0.apk",
      "appium:appPackage": "com.wdiodemoapp",
      "appium:appWaitActivity": ".MainActivity"
    }
    ```
3.  **Certifique-se de que o Appium Server está rodando** (passo 2 de "Como Rodar os Testes").
4.  Clique em "Start Session" no Appium Inspector. Agora você poderá inspecionar os elementos da tela do seu aplicativo e copiar seus localizadores para usar nos seus Page Objects.

## Boas Práticas e Organização

*   **Page Object Model (POM)**: A arquitetura do projeto segue o POM, separando a lógica de interação com a UI dos scripts de teste, tornando os testes mais legíveis, reutilizáveis e fáceis de manter.
*   **Seletores Robustos**: Ao usar o Appium Inspector, prefira `resource-id` (para Android) ou `accessibility id` (para iOS) para identificar elementos, pois são mais estáveis do que XPaths complexos.
*   **Modularização**: Mantenha os Page Objects e os testes pequenos e focados em uma única responsabilidade.

## Controle de Versão e CI/CD (GitHub Actions)

O projeto está configurado para controle de versão com Git. Para integração contínua e entrega contínua (CI/CD) usando GitHub Actions, você pode configurar um arquivo de workflow em `.github/workflows/main.yml`. Um exemplo de configuração pode ser encontrado abaixo.