import { NgTemplateOutlet, CommonModule } from '@angular/common';
import {
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    OnDestroy,
    OnInit,
    ViewEncapsulation,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { FuseNavigationService } from '@fuse/components/navigation'; // Thabbet mel path hatha, ken 3mal ghalta radad_hou relative path b-yedek kima: '../../../../@fuse/components/navigation'
import { TranslocoService } from '@ngneat/transloco';
import { Subject, take, takeUntil } from 'rxjs';

// ... (Keep the imports at the top)

@Component({
    selector     : 'languages',
    templateUrl  : './languages.component.html',
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    exportAs     : 'languages',
    standalone   : true,
    imports      : [MatButtonModule, MatMenuModule, NgTemplateOutlet, CommonModule, MatIconModule], // 👈 Na77ina MatIconModule bech nkhaddmo standard img tag ashal w adhmen!
})
export class LanguagesComponent implements OnInit, OnDestroy {
    availableLangs: any[] = [];
    activeLang: string = 'en';
    flagCodes: any = {
        en: 'us', // Flag mta3 l'anglais (US)
        fr: 'fr', // Flag mta3 l'entreprise (FR)
        ar: 'ar'  // Flag mta3 t-Tunisie (TN) 👈 Baddalna ID l 'ar' bech ya9ra l-Arabe standard ken famma translation!
    };
    private _unsubscribeAll: Subject<any> = new Subject<any>();

    constructor(
        private _changeDetectorRef: ChangeDetectorRef,
        private _fuseNavigationService: FuseNavigationService,
        private _translocoService: TranslocoService
    ) {}

    ngOnInit(): void {
        // Lista ndhifa barka m-guedda s7iha
        this.availableLangs = [
            { id: 'en', label: 'English' },
            { id: 'fr', label: 'Français' },
            { id: 'ar', label: 'Arabic' }
        ];

        // Subscribe to language changes
        this._translocoService.langChanges$
            .pipe(takeUntil(this._unsubscribeAll))
            .subscribe((activeLang) => {
                this.activeLang = activeLang || 'en';
                this._updateNavigation(this.activeLang);
                this._changeDetectorRef.markForCheck();
            });
    }

    ngOnDestroy(): void {
        this._unsubscribeAll.next(null);
        this._unsubscribeAll.complete();
    }

    setActiveLang(lang: string): void {
        this._translocoService.setActiveLang(lang);
    }

    trackByFn(index: number, item: any): any {
        return item.id || index;
    }

    // ... (Keep the private _updateNavigation method as it is below)

    private _updateNavigation(lang: string): void {
        const navComponent = this._fuseNavigationService.getComponent<any>('mainNavigation');

        if (!navComponent) {
            return;
        }

        const navigation = navComponent.navigation || { default: [] };
        const navArray = Array.isArray(navigation) ? navigation : (navigation as any).default;

        if (!navArray) {
            return;
        }

        // Update Project Dashboard title
        const projectDashboardItem = this._fuseNavigationService.getItem('dashboards.project', navArray);
        if (projectDashboardItem) {
            this._translocoService.selectTranslate('Project').pipe(take(1)).subscribe((translation) => {
                projectDashboardItem.title = translation;
                navComponent.refresh();
            });
        }

        // Update Analytics Dashboard title
        const analyticsDashboardItem = this._fuseNavigationService.getItem('dashboards.analytics', navArray);
        if (analyticsDashboardItem) {
            this._translocoService.selectTranslate('Analytics').pipe(take(1)).subscribe((translation) => {
                analyticsDashboardItem.title = translation;
                navComponent.refresh();
            });
        }
    }
}