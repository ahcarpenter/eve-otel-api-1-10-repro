# eve 1.5 + @opentelemetry/api 1.10 startup reproduction

Minimal reproduction for an eve startup failure. eve 1.5.0 bundles its own copy of `@opentelemetry/api` 1.9.1. When the app also installs `@opentelemetry/api` 1.10.0 (the version OpenTelemetry JS SDK 3 requires) and registers anything through it, eve's OpenTelemetry registration is refused and the process exits.

## Versions

- `eve` 1.5.0
- `@opentelemetry/api` 1.10.0

## What changed from `eve init`

This is `npx eve@1.5.0 init otel-repro -n --model openai/gpt-5` with only these changes:

- `agent/instrumentation/otel.ts` enables eve's OpenTelemetry tracing.
- `agent/instrumentation/startup.ts` registers a diag logger through the app's own `@opentelemetry/api` in its `setup`.
- `@opentelemetry/api` 1.10.0 added as a dependency (`npm install --save-exact eve@1.5.0 @opentelemetry/api@1.10.0`).
- This README replaces the scaffold's README.

## Steps to reproduce

```sh
npm install
npx eve build
PORT=3917 npx eve start
```

## Expected

The server starts and `GET /eve/v1/health` answers 200.

## Actual

The process exits with code 1 before it listens:

```
Error: @opentelemetry/api: Registration of version v1.10.0 for context does not match previously registered API v1.9.1
Error: @opentelemetry/api: Registration of version v1.10.0 for trace does not match previously registered API v1.9.1
Error: @opentelemetry/api: Registration of version v1.10.0 for propagation does not match previously registered API v1.9.1
Error: eve could not register OpenTelemetry because another runtime already owns the global tracer provider. Remove the other `registerOTel` call, or move its exporters into eve's `otelIntegration({ spanProcessors: [...] })`.
Built server process exited (code=1, signal=null) before printing its URL.
```

## Controls

- With `npm install --save-exact @opentelemetry/api@1.9.1` and a rebuild, the server starts and `/eve/v1/health` answers 200.
- With `@opentelemetry/api` 1.10.0 but `agent/instrumentation/startup.ts` removed, the server also starts.
