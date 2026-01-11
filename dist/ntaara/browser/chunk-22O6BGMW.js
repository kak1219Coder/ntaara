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

// src/app/features/admin/services-management/services-management.ts
var ServicesManagementComponent = class _ServicesManagementComponent {
  static \u0275fac = function ServicesManagementComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServicesManagementComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ServicesManagementComponent, selectors: [["app-services-management"]], decls: 2, vars: 0, template: function ServicesManagementComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "p");
      \u0275\u0275text(1, "services-management works!");
      \u0275\u0275domElementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ServicesManagementComponent, [{
    type: Component,
    args: [{ selector: "app-services-management", imports: [], template: "<p>services-management works!</p>\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ServicesManagementComponent, { className: "ServicesManagementComponent", filePath: "src/app/features/admin/services-management/services-management.ts", lineNumber: 9 });
})();
export {
  ServicesManagementComponent
};
//# sourceMappingURL=chunk-22O6BGMW.js.map
