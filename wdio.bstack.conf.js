import 'dotenv/config'

export const config = {
    user: process.env.BROWSERSTACK_USERNAME,
    key: process.env.BROWSERSTACK_ACCESS_KEY,
    hostname: 'hub.browserstack.com',

    specs: [
        './test/specs/**/*.e2e.js'
    ],
    suites: {
        login: [
            './test/specs/login.e2e.js'
        ],
        form: [
            './test/specs/form.e2e.js'
        ]
    },

    maxInstances: 1,

    capabilities: [
        {
            platformName: 'Android',
            'appium:deviceName': 'Samsung Galaxy S23',
            'appium:platformVersion': '13.0',
            'appium:automationName': 'UiAutomator2',
            'appium:app': process.env.BROWSERSTACK_APP_URL, // preenchido após o upload do APK (bs://...)
            'bstack:options': {
                projectName: 'CarrefourApp',
                buildName: `CarrefourApp Build ${process.env.CI_PIPELINE_ID || 'local'}`,
                sessionName: 'Mobile E2E Tests',
                debug: true,
                networkLogs: true,
            }
        }
    ],

    logLevel: 'info',
    bail: 0,
    waitforTimeout: 30000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    services: ['browserstack'],

    framework: 'mocha',
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },

    reporters: [
        'spec',
        ['allure', {
            outputDir: 'allure-results',
            disableWebdriverStepsReporting: true,
            disableWebdriverScreenshotsReporting: true,
        }]
    ],
};