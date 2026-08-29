"use client";

export function CookieSettingsButton() {
    return (
        <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("veyca:open-cookie-settings"))}
            className="text-xs text-muted transition-colors hover:text-ink"
        >
            Cookie Settings
        </button>
    );
}
