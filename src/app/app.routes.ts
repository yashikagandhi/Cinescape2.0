import { Routes } from '@angular/router';
import { DetailsPage } from './details-page/details-page';
import { Home } from './home/home';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'movies/:id',
        component: DetailsPage
    }
];
