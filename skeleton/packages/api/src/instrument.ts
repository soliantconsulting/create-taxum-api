import * as Sentry from "@sentry/node";

// Must be loaded via --import before any application module so Sentry can hook
// node modules as they load.
if (process.env.SENTRY_DSN) {
    const tracesSampleRate = Number.parseFloat(process.env.SENTRY_TRACES_SAMPLE_RATE ?? "0");

    Sentry.init({
        dsn: process.env.SENTRY_DSN,
        environment: process.env.SENTRY_ENVIRONMENT,
        release: process.env.SENTRY_RELEASE,
        tracesSampleRate,
        // Unsampled request spans still hook every response, so only create them when tracing is on.
        integrations: [Sentry.httpIntegration({ spans: tracesSampleRate > 0 })],
    });
}
