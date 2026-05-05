type LogLevel = "debug" | "info" | "warn" | "error";

type LogPayload = {
  message: string;
  context?: Record<string, unknown>;
  error?: unknown;
};

function write(level: LogLevel, payload: LogPayload) {
  const entry = {
    level,
    message: payload.message,
    context: payload.context,
    error: serializeError(payload.error),
    timestamp: new Date().toISOString()
  };

  if (level === "error") {
    console.error(entry);
    return;
  }

  if (level === "warn") {
    console.warn(entry);
    return;
  }

  console.info(entry);
}

function serializeError(error: unknown) {
  if (error instanceof Error) {
    return {
      name: error.name,
      message: error.message,
      stack: error.stack
    };
  }

  return error;
}

export const clientLogger = {
  debug: (message: string, context?: Record<string, unknown>) => write("debug", { message, context }),
  info: (message: string, context?: Record<string, unknown>) => write("info", { message, context }),
  warn: (message: string, context?: Record<string, unknown>) => write("warn", { message, context }),
  error: (message: string, error?: unknown, context?: Record<string, unknown>) => write("error", { message, error, context })
};
