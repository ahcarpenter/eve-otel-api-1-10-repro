import { DiagConsoleLogger, DiagLogLevel, diag } from "@opentelemetry/api";
import { defineInstrumentation } from "eve/instrumentation";

export default defineInstrumentation({
  setup: () => {
    // Any global registration through the app's own @opentelemetry/api 1.10.0
    // (an SDK 3 logger or meter provider does the same).
    diag.setLogger(new DiagConsoleLogger(), DiagLogLevel.WARN);
  },
});
