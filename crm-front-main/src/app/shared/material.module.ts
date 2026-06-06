import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatStep, MatStepperModule } from '@angular/material/stepper';
import {MatInput, MatInputModule} from "@angular/material/input";
import {MatButtonModule} from "@angular/material/button";
import {MatCheckbox} from "@angular/material/checkbox";
import {MatDialogActions, MatDialogClose, MatDialogContent} from "@angular/material/dialog";
import {MatSelectModule} from "@angular/material/select";
import {MatAutocomplete, MatAutocompleteTrigger} from "@angular/material/autocomplete";
import {MatTooltipModule} from "@angular/material/tooltip";
import {MatSortModule} from "@angular/material/sort";
import {MatSliderModule} from "@angular/material/slider";
import {MatProgressSpinner} from "@angular/material/progress-spinner";

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    MatFormFieldModule,
    MatStep,
    MatStepperModule,
    MatInput,
    MatButtonModule,
    MatInputModule,
    MatCheckbox,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatFormFieldModule,
    MatInputModule,
    MatCheckbox,
    MatDialogActions,
    MatDialogClose,
    MatSelectModule,
    MatAutocomplete,
    MatAutocompleteTrigger,
    MatTooltipModule,
    MatSortModule,
    MatSliderModule,
    MatProgressSpinner
  ],
  exports: [
    CommonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    MatFormFieldModule,
    MatStep,
    MatInput,
    MatButtonModule,
    MatStepperModule,
    MatInputModule,
    MatCheckbox,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatSelectModule,
    MatAutocomplete,
    MatAutocompleteTrigger,
    MatTooltipModule,
    MatSortModule,
    MatSliderModule,
    MatProgressSpinner
  ],
})
export class MaterialModule {}
