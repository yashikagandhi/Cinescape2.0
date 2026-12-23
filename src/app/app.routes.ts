import { Routes } from '@angular/router';
import { DetailsPage } from './details-page/details-page';
import { Home } from './home/home';
import { BookingPage } from './booking-page/booking-page';
import { SelectSeat } from './select-seat/select-seat';
import { PaymentPage } from './payment-page/payment-page';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'movies/:id',
        component: DetailsPage
    },

    {
        path: 'booking/:id',
        component: BookingPage
    },

    {
        path: 'selectSeat/:id/:theatre-id',
        component: SelectSeat
    },

    {
        path: 'payment/:id/:theatre-id',
        component: PaymentPage
    }
];
