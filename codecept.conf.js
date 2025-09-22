require("dotenv").config();
const path = require('path');
const fs = require('fs');
const glob = require('glob');
const rootDir = path.resolve(__dirname);

const features = filterFiles(glob.sync(path.resolve(rootDir, './features/**/*.feature')));
const steps = filterFiles(glob.sync(path.resolve(rootDir, './step_definitions/**/*.js')));

const Playwright = {
  browser: 'chromium',
  url: 'https://www.ebay.com',
  show: true
}

exports.config = {
  output: path.resolve(rootDir, './output'),
  helpers: {
    Playwright: Playwright
  },
  include: {
    I: path.resolve(rootDir, "./steps_file.js"),
    HomePage: './pages/HomePage.js',
    SignInPage: './pages/SignInPage.js',
    TwoStepPage: './pages/TwoStepPage.js',
    ForgotPasswordPage: './pages/ForgotPasswordPage.js',
    CaptchaPage: './pages/CaptchaPage.js',
    AccountPage: './pages/AccountPage.js',
    GoogleAuthPage: './pages/GoogleAuthPage.js',
    SecurityNoticePage: './pages/SecurityNoticePage.js'
  },
  mocha: {
    reporterOptions: {
      'codeceptjs-cli-reporter': {
        stdout: '-',
        options: {
          verbose: true,
          steps: true,
        },
      },
      mochawesome: {
        stdout: path.resolve(__dirname, './output/console_mocha.log'),
        options: {
          reportDir: path.resolve(__dirname, './output'),
          reportFilename: 'report',
        },
      },
      'mocha-junit-reporter': {
        stdout: path.resolve(__dirname, './output/console_junit.log'),
        options: {
          mochaFile: path.resolve(__dirname, './output/result.xml'),
          attachments: true,
        },
      },
    },
  },
  timeout: 2000000,
  teardown: null,
  keepCookies: true,
  keepLocalStorage: true,
  gherkin: {
    features,
    steps,
  },
  plugins: {
    screenshotOnFail: { enabled: true },
    tryTo: { enabled: true },
    retryFailedStep: {
      enabled: true,
      retries: 3,
    },
    retryTo: { enabled: true },
    eachElement: { enabled: true },
    pauseOnFail: {},
    autoDelay: { enabled: true },
    allure: {
      enabled: true,
      require: 'allure-codeceptjs',
      outputDir: path.resolve(__dirname, './output/allure-results'),
    },
  },
  stepTimeout: 1500000,
  stepTimeoutOverride: [
    { pattern: "wait.*", timeout: 100000 },
    { pattern: "amOnPage", timeout: 100000 },
  ],
  require: [],
  name: 'Automation_Ebay_Website'
}