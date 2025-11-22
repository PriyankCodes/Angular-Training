import { Routes } from "@angular/router";
import { ContactList } from "./contact-list/contact-list";
import { ContactDetail } from "./contact-detail/contact-detail";

export const CONTACT_ROUTES: Routes = [
    { path: '', redirectTo: 'list', pathMatch: 'full' },
    { path: 'list', component: ContactList, title: 'Contact List' },
    { path: ':id', component: ContactDetail, title: 'Contact Detail' }
]