import "./chunk-Y5RQAIA6.js";

// src/app/features/visitor/visitor.routes.ts
var VISITOR_ROUTES = [
  {
    path: "",
    loadComponent: () => import("./chunk-UI5YYYUG.js").then((m) => m.HomeComponent)
  },
  {
    path: "projects",
    loadComponent: () => import("./chunk-XQ63T34O.js").then((m) => m.ProjectListComponent)
  },
  {
    path: "projects/:id",
    loadComponent: () => import("./chunk-25IISP7C.js").then((m) => m.ProjectDetailComponent)
  },
  {
    path: "services",
    loadComponent: () => import("./chunk-XZJRE3DY.js").then((m) => m.ServicesComponent)
  },
  {
    path: "skills",
    loadComponent: () => import("./chunk-KCMAC4PW.js").then((m) => m.SkillsComponent)
  },
  {
    path: "contact",
    loadComponent: () => import("./chunk-EQOOKI5S.js").then((m) => m.ContactComponent)
  }
];
export {
  VISITOR_ROUTES
};
//# sourceMappingURL=chunk-23NOWUJT.js.map
