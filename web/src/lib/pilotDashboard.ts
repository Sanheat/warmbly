export const pilotDashboard = import.meta.env.VITE_WARMBLY_FULL_DASHBOARD !== "true";

const hiddenPaths = [
    "/app/leads",
    "/app/forms",
    "/app/integrations",
    "/app/automations",
    "/app/placement",
    "/app/slack",
    "/app/billing",
    "/app/oauth-apps",
    "/app/emails/buy",
    "/app/agency/store",
    "/app/agency/billing",
    "/app/agency/settings/billing",
    "/app/settings/ai-skills",
    "/app/settings/billing",
    "/app/settings/connections",
    "/app/settings/mailbox-sign-in",
    "/app/settings/oauth-apps",
    "/app/settings/social",
    "/app/settings/warmbly-cloud",
    "/app/settings/webhooks",
    "/app/unibox/social",
];

export function isHiddenDashboardPath(pathname: string): boolean {
    if (!pilotDashboard) return false;
    let path = pathname;
    try {
        path = decodeURIComponent(pathname);
    } catch {
        // Malformed escapes are left to the router's not-found handling.
    }
    path = path.toLowerCase().replace(/\/{2,}/g, "/");
    return hiddenPaths.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}
