import { Route } from '@angular/router';

export const appRoutes: Route[] = [{
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
}, {
    path: 'home',
    loadChildren: () => import('./dashboard-main/dashboard-main-module').then(m => m.DashboardMainModule)
}];
