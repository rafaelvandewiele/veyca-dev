"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

type Consent = "accepted" | "rejected";

const consentCookieName = "veyca_cookie_consent";
const consentDuration = 60 * 60 * 24 * 180;
const trackerScript = "(function(ss,ex){ window.ldfdr=window.ldfdr||function(){(ldfdr._q=ldfdr._q||[]).push([].slice.call(arguments));}; (function(d,s){ var fs=d.getElementsByTagName(s)[0]; function ce(src){ var cs=d.createElement(s); cs.src=src; cs.async=1; fs.parentNode.insertBefore(cs,fs); }; ce('https://sc.lfeeder.com/lftracker_v1_'+ss+(ex?'_'+ex:'')+'.js'); })(document,'script'); })('bElvO73zvN18ZMqj');";

declare global {
    interface Window {
        ldfdr?: {
            acceptCookie?: () => void;
        };
    }
}

function readConsent(): Consent | null {
    const value = document.cookie
        .split("; ")
        .find((cookie) => cookie.startsWith(`${consentCookieName}=`))
        ?.split("=")[1];

    return value === "accepted" || value === "rejected" ? value : null;
}

function deleteTrackerStorage() {
    ["_lfa", "_lfa_consent", "_lfa_test_cookie_stored"].forEach((name) => {
        document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    });
    localStorage.removeItem("_lfa_expiry");
}

export function CookieConsent() {
    const [consent, setConsent] = useState<Consent | null>(null);
    const [isReady, setIsReady] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        setConsent(readConsent());
        setIsReady(true);

        const openSettings = () => setIsOpen(true);
        window.addEventListener("veyca:open-cookie-settings", openSettings);
        return () => window.removeEventListener("veyca:open-cookie-settings", openSettings);
    }, []);

    function saveConsent(value: Consent) {
        document.cookie = `${consentCookieName}=${value}; Max-Age=${consentDuration}; Path=/; SameSite=Lax; Secure`;
        setConsent(value);
        setIsOpen(false);

        if (value === "rejected") {
            deleteTrackerStorage();
        }
    }

    if (!isReady) {
        return null;
    }

    const showBanner = consent === null || isOpen;

    return (
        <>
            {consent === "accepted" && (
                <Script
                    id="leadfeeder-tracker"
                    strategy="afterInteractive"
                    onLoad={() => window.ldfdr?.acceptCookie?.()}
                >
                    {trackerScript}
                </Script>
            )}

            {showBanner && (
                <section
                    className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-xl border border-line bg-base-2 p-5 shadow-2xl sm:bottom-6"
                    aria-label="Cookie preferences"
                    role="dialog"
                    aria-modal="true"
                >
                    <h2 className="font-display text-lg font-semibold text-ink">Cookie preferences</h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                        We use an optional analytics cookie from Leadfeeder to understand how businesses use this site.
                        You can accept or reject it. Essential preference storage remembers your choice.
                    </p>
                    <a href="/cookies" className="mt-3 inline-block text-sm text-brand-glow hover:underline">
                        Read our Cookie Policy
                    </a>
                    <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={() => saveConsent("rejected")}
                            className="rounded-md border border-line px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface"
                        >
                            Reject analytics
                        </button>
                        <button
                            type="button"
                            onClick={() => saveConsent("accepted")}
                            className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
                        >
                            Accept analytics
                        </button>
                    </div>
                </section>
            )}
        </>
    );
}
