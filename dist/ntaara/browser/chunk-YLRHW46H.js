import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵtext
} from "./chunk-ZGSBTGXN.js";
import "./chunk-Y5RQAIA6.js";

// src/app/features/admin/profile-settings/profile-settings.ts
var ProfileSettingsComponent = class _ProfileSettingsComponent {
  static \u0275fac = function ProfileSettingsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProfileSettingsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProfileSettingsComponent, selectors: [["app-profile-settings"]], decls: 2, vars: 0, template: function ProfileSettingsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "p");
      \u0275\u0275text(1, "profile-settings works!");
      \u0275\u0275domElementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProfileSettingsComponent, [{
    type: Component,
    args: [{ selector: "app-profile-settings", imports: [], template: "<p>profile-settings works!</p>\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProfileSettingsComponent, { className: "ProfileSettingsComponent", filePath: "src/app/features/admin/profile-settings/profile-settings.ts", lineNumber: 9 });
})();
export {
  ProfileSettingsComponent
};
//# sourceMappingURL=chunk-YLRHW46H.js.map
