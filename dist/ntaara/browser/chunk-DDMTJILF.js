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

// src/app/features/admin/messages/messages.ts
var MessagesComponent = class _MessagesComponent {
  static \u0275fac = function MessagesComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MessagesComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MessagesComponent, selectors: [["app-messages"]], decls: 2, vars: 0, template: function MessagesComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "p");
      \u0275\u0275text(1, "messages works!");
      \u0275\u0275domElementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MessagesComponent, [{
    type: Component,
    args: [{ selector: "app-messages", imports: [], template: "<p>messages works!</p>\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MessagesComponent, { className: "MessagesComponent", filePath: "src/app/features/admin/messages/messages.ts", lineNumber: 9 });
})();
export {
  MessagesComponent
};
//# sourceMappingURL=chunk-DDMTJILF.js.map
