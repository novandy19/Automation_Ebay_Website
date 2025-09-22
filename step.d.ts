/// <reference types='codeceptjs' />
// typeof import type of module in mobile android
type steps_file = typeof import('./steps_file.js');
// type loginCrmlPage=typeof import('./pages/web/login_crml_page.js');


// import for modul
// type WireMockHelper = import('./helpers/wiremock_helper.js');

declare namespace CodeceptJS {
  interface SupportObject { I: I,
     current: any,
    // Web Config
    // loginCrmlPage:loginCrmlPage,
   

    }
  interface Methods extends Appium, REST,Playwright,WireMockHelper, JsonHelper{}
  interface I extends ReturnType<steps_file>, WithTranslation<Methods> {}
  namespace Translation {
    interface Actions {}
  }
}
