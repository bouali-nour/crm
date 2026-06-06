import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector     : 'contacts',
    templateUrl  : './contacts.component.html',
    encapsulation: ViewEncapsulation.None,
    standalone   : true,
    imports      : [
        CommonModule,
        RouterModule,
        RouterOutlet,
        MatButtonModule,
        MatIconModule
    ]
})
export class ContactsComponent {
    constructor() {}
}