require("dotenv").config();
const path = require('path');
const fs = require('fs');
const glob = require('glob');
const rootDir = path.resolve(__dirname);

const filterFiles = files =>
  files.filter(f => fs.existsSync(f) && fs.lstatSync(f).isFile());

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
    HomePage: path.resolve(rootDir,'./pages/home_page.js'),
    SignInPage: path.resolve(rootDir,'./pages/sign_in_page.js'),
    TwoStepPage: path.resolve(rootDir,'./pages/two_step_page.js'),
    ForgotPasswordPage: path.resolve(rootDir,'./pages/forgot_password_page.js'),
    CaptchaPage: path.resolve(rootDir,'./pages/captcha_page.js'),
    AccountPage: path.resolve(rootDir, './pages/account_page.js'),
    GoogleAuthPage: path.resolve(rootDir,'./pages/google_auth_page.js'),
    SecurityNoticePage: path.resolve(rootDir,'./pages/security_notice_page.js'),
    SearchPage: path.resolve(rootDir,'./pages/SearchPage.js'),
    ResultsPage: path.resolve(rootDir,'./pages/ResultsPage.js'),
    FiltersPanel: path.resolve(rootDir,'./pages/FiltersPanel.js'),
    SortMenu: path.resolve(rootDir,'./pages/SortMenu.js'),
    Pagination: path.resolve(rootDir,'./pages/Pagination.js'),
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
      enabled: false,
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