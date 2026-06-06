import { NgModule } from '@angular/core';
import { CommonModule, I18nPluralPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FuseAlertComponent } from "../../@fuse/components/alert";

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterLink,
    FuseAlertComponent,
    FormsModule,
    ReactiveFormsModule,
    I18nPluralPipe
  ],
  exports: [
    CommonModule,
    RouterLink,
    FuseAlertComponent,
    FormsModule,
    ReactiveFormsModule,
    I18nPluralPipe
  ],
})
export class SharedModule { }
