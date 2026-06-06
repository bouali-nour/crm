export class routes {
    private static Url = '';
    public static get baseUrl(): string {
        return this.Url;
    }

    // ============= AUTH =============
    public static get signIn(): string {
        return this.baseUrl + '/sign-in';
    }
    public static get signUp(): string {
        return this.baseUrl + '/sign-up';
    }
    public static get confirmationRequired(): string {
        return this.baseUrl + '/confirmation-required';
    }
    // ============= AUTH =============
    
    // ============= DASHBOARD =============
    public static get dashboard(): string {
        return this.baseUrl + '/dashboards';
    }
    public static get dashboardsProjects(): string {
        return this.dashboard + '/project';
    }
    // ============= DASHBOARD =============

}