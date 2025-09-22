/// <reference types='codeceptjs' />
// typeof import type of module in mobile android
type steps_file = typeof import('./steps_file.js');
// type loginCrmlPage=typeof import('./pages/web/login_crml_page.js');
type HomePage = typeof import('./pages/home_page.js');
type SignInPage = typeof import('./pages/sign_in_page.js');
type TwoStepPage = typeof import('./pages/two_step_page.js');
type ForgotPasswordPage = typeof import('./pages/forgot_password_page.js');
type CaptchaPage = typeof import('./pages/captcha_page.js');
type AccountPage = typeof import('./pages/account_page.js');
type GoogleAuthPage = typeof import('./pages/google_auth_page.js');
type SecurityNoticePage = typeof import('./pages/security_notice_page.js');


// import for modul
// type WireMockHelper = import('./helpers/wiremock_helper.js');

declare namespace CodeceptJS {
  interface SupportObject { I: I,
     current: any,
    // Web Config
    // loginCrmlPage:loginCrmlPage,
    HomePage:HomePage,
    SignInPage :SignInPage,
    TwoStepPage:TwoStepPage,
    ForgotPasswordPage:ForgotPasswordPage,
    CaptchaPage:CaptchaPage,
    AccountPage:AccountPage,
    GoogleAuthPage:GoogleAuthPage,
    SecurityNoticePage:SecurityNoticePage
   

    }
  interface Methods extends Appium, REST,Playwright,WireMockHelper, JsonHelper{}
  interface I extends ReturnType<steps_file>, WithTranslation<Methods> {}
  namespace Translation {
    interface Actions {}
  }
}
