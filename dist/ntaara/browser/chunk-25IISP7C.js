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

// src/app/features/visitor/projects/project-detail/project-detail.ts
var ProjectDetailComponent = class _ProjectDetailComponent {
  static \u0275fac = function ProjectDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProjectDetailComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProjectDetailComponent, selectors: [["app-project-detail"]], decls: 2, vars: 0, template: function ProjectDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "p");
      \u0275\u0275text(1, "project-detail works!");
      \u0275\u0275domElementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProjectDetailComponent, [{
    type: Component,
    args: [{ selector: "app-project-detail", imports: [], template: "<p>project-detail works!</p>\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProjectDetailComponent, { className: "ProjectDetailComponent", filePath: "src/app/features/visitor/projects/project-detail/project-detail.ts", lineNumber: 9 });
})();
export {
  ProjectDetailComponent
};
//# sourceMappingURL=chunk-25IISP7C.js.map
