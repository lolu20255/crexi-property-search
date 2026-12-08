import { Route } from '@angular/router';

export const appRoutes: Route[] = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'properties',
    },
    {
        path: 'properties',
        title: 'Property Search | Crexi',
        loadComponent: () => import('./properties/property-search/property-search.page'),
    },
    {
        path: 'properties/:id',
        title: 'Property Details | Crexi',
        loadComponent: () => import('./properties/property-detail/property-detail.page'),
    },
    {
        path: '**',
        redirectTo: 'properties',
    },
];
