import {
  AuthService,
  Router
} from "./chunk-LCC7RLQL.js";
import {
  inject
} from "./chunk-ZGSBTGXN.js";
import "./chunk-Y5RQAIA6.js";

// src/app/core/guards/auth.guard.ts
var authGuard = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isAuthenticated()) {
    return true;
  }
  router.navigate(["/admin/login"], { queryParams: { returnUrl: state.url } });
  return false;
};

// src/app/features/admin/admin.routes.ts
var ADMIN_ROUTES = [
  {
    path: "login",
    loadComponent: () => import("./chunk-V4WFGVEF.js").then((m) => m.LoginComponent)
  },
  {
    path: "dashboard",
    canActivate: [authGuard],
    loadComponent: () => import("./chunk-STOP2YHE.js").then((m) => m.DashboardComponent)
  },
  {
    path: "projects",
    canActivate: [authGuard],
    loadComponent: () => import("./chunk-PWIT5N6M.js").then((m) => m.ProjectsManagementComponent)
  },
  {
    path: "services",
    canActivate: [authGuard],
    loadComponent: () => import("./chunk-22O6BGMW.js").then((m) => m.ServicesManagementComponent)
  },
  {
    path: "skills",
    canActivate: [authGuard],
    loadComponent: () => import("./chunk-V4SWOOLV.js").then((m) => m.SkillsManagementComponent)
  },
  {
    path: "messages",
    canActivate: [authGuard],
    loadComponent: () => import("./chunk-DDMTJILF.js").then((m) => m.MessagesComponent)
  },
  {
    path: "profile",
    canActivate: [authGuard],
    loadComponent: () => import("./chunk-YLRHW46H.js").then((m) => m.ProfileSettingsComponent)
  },
  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full"
  }
];
export {
  ADMIN_ROUTES
};
//# sourceMappingURL=chunk-YL5KPQFG.js.map
