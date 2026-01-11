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

// src/app/features/visitor/skills/skills.ts
var SkillsComponent = class _SkillsComponent {
  static \u0275fac = function SkillsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SkillsComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SkillsComponent, selectors: [["app-skills"]], decls: 2, vars: 0, template: function SkillsComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "p");
      \u0275\u0275text(1, "skills works!");
      \u0275\u0275domElementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SkillsComponent, [{
    type: Component,
    args: [{ selector: "app-skills", imports: [], template: "<p>skills works!</p>\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SkillsComponent, { className: "SkillsComponent", filePath: "src/app/features/visitor/skills/skills.ts", lineNumber: 9 });
})();
export {
  SkillsComponent
};
//# sourceMappingURL=chunk-KCMAC4PW.js.map
