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

// src/app/features/visitor/projects/project-list/project-list.ts
var ProjectListComponent = class _ProjectListComponent {
  static \u0275fac = function ProjectListComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ProjectListComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProjectListComponent, selectors: [["app-project-list"]], decls: 2, vars: 0, template: function ProjectListComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "p");
      \u0275\u0275text(1, "project-list works!");
      \u0275\u0275domElementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProjectListComponent, [{
    type: Component,
    args: [{ selector: "app-project-list", imports: [], template: "<p>project-list works!</p>\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProjectListComponent, { className: "ProjectListComponent", filePath: "src/app/features/visitor/projects/project-list/project-list.ts", lineNumber: 9 });
})();
export {
  ProjectListComponent
};
//# sourceMappingURL=chunk-XQ63T34O.js.map
