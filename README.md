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

## Configuração da Pipeline e Execução no Browserstack

Este projeto foi configurado para rodar em pipeline, utilizando o Browserstack para execução de testes em nuvem.

*   **Configuração do Browserstack:**
    1.  Crie uma conta no Browserstack e obtenha suas credenciais (usuário e chave de acesso).
    2.  Configure as variáveis de ambiente `BROWSERSTACK_USERNAME` e `BROWSERSTACK_ACCESS_KEY` no seu ambiente de CI/CD (por exemplo, no GitLab CI/CD ou GitHub Actions).
    3.  O arquivo [`wdio.bstack.conf.js`](wdio.bstack.conf.js) contém a configuração específica para o Browserstack. Certifique-se de que as capacidades desejadas estejam configuradas corretamente neste arquivo.

*   **Configuração do APK no Drive:**
    1.  O APK do aplicativo a ser testado deve ser hospedado em um local acessível pela pipeline, como um Google Drive compartilhado, AWS S3 ou outro serviço de armazenamento de arquivos.
    2.  A URL pública do APK deve ser fornecida na configuração do Browserstack ou como uma variável de ambiente na pipeline, para que o Browserstack possa fazer o download e instalar o aplicativo no dispositivo virtual.
    3.  No nosso exemplo, a `app` capacidade no `wdio.bstack.conf.js` apontaria para essa URL.

## Modos de Execução Local

Você pode executar os testes de diferentes maneiras localmente:

*   **Executar todos os testes:**
    ```bash
    npx wdio run wdio.conf.js
    ```
*   **Executar uma suíte específica (ex: login):**
    ```bash
    npx wdio run wdio.conf.js --suite login
    ```
*   **Executar com Browserstack configurado (localmente) para uma suíte específica:**
    ```bash
    npx wdio run ./wdio.bstack.conf.js --suite login
    ```

## Configuração da Pipeline para Execução Manual

A pipeline foi configurada para execução manual (`when: manual`) para evitar o consumo desnecessário de minutos da conta do Browserstack.

*   Para que a pipeline execute automaticamente a cada commit, você precisará comentar ou remover a linha `when: manual` no arquivo de configuração da pipeline (ex: `.gitlab-ci.yml` ou `.github/workflows/main.yml`).

## Relatórios Allure

Para visualizar os relatórios de execução dos testes, siga os passos abaixo:

*   **Gerar e Servir os Relatórios:**
    ```bash
    npx allure serve allure-results
    ```
    Este comando abrirá uma interface web com os resultados detalhados dos testes.

*   **Limpar os Resultados Antigos:**
    Para remover os resultados de execuções anteriores, utilize:
    ```bash
    Remove-Item -Path allure-results -Recurse -Force
    ```
    (Este comando é para PowerShell. Para Bash/Zsh, use `rm -rf allure-results`)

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

## Arquitetura e Decisões Técnicas

Este projeto foi desenvolvido com o WebdriverIO, uma ferramenta robusta para automação de testes. As decisões técnicas foram guiadas pela necessidade de criar uma estrutura de testes escalável e de fácil manutenção, mesmo com a experiência inicial limitada com a ferramenta.

*   **WebdriverIO**: A escolha do WebdriverIO foi motivada pela sua flexibilidade e a vasta comunidade, que oferece suporte e recursos. Embora a experiência inicial com a ferramenta fosse limitada, a documentação abrangente e exemplos disponíveis facilitaram a curva de aprendizado.
*   **Appium**: Utilizado como bridge para interagir com aplicativos móveis (Android e iOS). Sua integração com WebdriverIO é bastante direta, permitindo o reuso de testes para diferentes plataformas móveis.
*   **Page Object Model (POM)**: A adoção do POM desde o início foi uma decisão crítica para garantir a manutenibilidade do projeto. Separar os elementos da UI e as interações em objetos de página distintos torna os testes mais legíveis, reduz a duplicação de código e facilita atualizações quando a UI muda.
*   **Allure Reporter**: Integrado para gerar relatórios detalhados e visuais das execuções de teste. Isso é crucial para a análise de falhas e para fornecer um panorama claro da saúde dos testes para stakeholders.
*   **Configurações Separadas (wdio.conf.js e wdio.bstack.conf.js)**: Manter arquivos de configuração separados para execução local e em nuvem (Browserstack) permite uma gestão mais eficiente dos ambientes, sem poluir a configuração principal com detalhes específicos de cada provedor.

## Testes Criados

Os seguintes testes foram desenvolvidos como parte deste projeto:

*   [`login.e2e.js`](test/specs/login.e2e.js): Testes de funcionalidade de login.
*   [`form.e2e.js`](test/specs/form.e2e.js): Testes relacionados a interações com formulários.
*   [`swipe.e2e.js`](test/specs/swipe.e2e.js): Testes para a funcionalidade de "swipe" (deslizar tela).

## Controle de Versão e CI/CD (GitHub Actions)

O projeto está configurado para controle de versão com Git. Para integração contínua e entrega contínua (CI/CD) usando GitHub Actions, você pode configurar um arquivo de workflow em `.github/workflows/main.yml`. Um exemplo de configuração pode ser encontrado abaixo.