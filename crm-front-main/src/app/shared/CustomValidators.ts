import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
    static passwordMatchValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
        const password = control.get('password');
        const rePassword = control.get('rePassword');
        if (password && rePassword) {
            const passwordsMatch = password.value === rePassword.value;
            return !passwordsMatch ? { passwordsMismatch: true } : null;
        }
        return null;
    };
}
