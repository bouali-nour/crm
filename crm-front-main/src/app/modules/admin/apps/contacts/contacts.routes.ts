import { Routes } from '@angular/router';
import { ContactsListComponent } from 'app/modules/admin/apps/contacts/list/list.component';
import { EditContactComponent } from 'app/modules/admin/apps/contacts/edit.component';

export default [
    // 👑 FIX SUPREME: On charge la liste DIRECTEMENT au premier niveau sans passer par un outlet bloqué !
    { 
        path: '', 
        component: ContactsListComponent 
    },
    // Page de modification reste accessible parfaitement via /apps/employees/edit/:id
    { 
        path: 'edit/:id', 
        component: EditContactComponent 
    }
] as Routes;