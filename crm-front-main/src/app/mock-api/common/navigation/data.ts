/* eslint-disable */
import { FuseNavigationItem } from '@fuse/components/navigation';

export const crmNavigation: FuseNavigationItem[] = [
    {
        id      : 'dashboards.analytics',
        title   : 'Tableau de Bord',
        type    : 'basic',
        icon    : 'heroicons_outline:chart-pie',
        link    : '/dashboards/analytics'
    },
    {
        id      : 'apps.contacts',
        title   : 'Gestion des Employés',
        type    : 'basic',
        icon    : 'heroicons_outline:users',
        link    : '/apps/contacts'
    },
    {
    id   : 'apps.payroll',
    title: 'Gestion de la Paie',
    type : 'basic',
    icon : 'heroicons_outline:banknotes',
    link : '/apps/payroll'
    },
    {
    id: 'leaves',
    title: 'Gestion des Congés',
    type: 'basic',
    icon: 'heroicons_outline:calendar-days',
    link: '/apps/leaves'
}
];

// Traja3 el variables hathom bech el API ykamal yakhdem mriguel
export const defaultNavigation: FuseNavigationItem[] = crmNavigation;
export const compactNavigation: FuseNavigationItem[] = crmNavigation;
export const futuristicNavigation: FuseNavigationItem[] = crmNavigation;
export const horizontalNavigation: FuseNavigationItem[] = crmNavigation;

// El objet 'navigation' elli hachtna bih fil layout
export const navigation: any = {
    default   : crmNavigation,
    compact   : crmNavigation,
    futuristic: crmNavigation,
    horizontal: crmNavigation
};