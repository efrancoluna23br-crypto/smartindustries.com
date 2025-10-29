// A simple logger utility for structured client-side logging.
// In a real-world scenario, this could integrate with a service like Datadog, LogRocket, etc.

const getTimestamp = () => new Date().toISOString();

type LogLevel = 'INFO' | 'WARN' | 'ERROR';

const log = (level: LogLevel, message: string, ...optionalParams: any[]) => {
  if (process.env.NODE_ENV === 'development') {
    const timestamp = getTimestamp();
    switch (level) {
      case 'INFO':
        console.info(`[${timestamp}] [${level}] ${message}`, ...optionalParams);
        break;
      case 'WARN':
        console.warn(`[${timestamp}] [${level}] ${message}`, ...optionalParams);
        break;
      case 'ERROR':
        console.error(`[${timestamp}] [${level}] ${message}`, ...optionalParams);
        break;
      default:
        console.log(`[${timestamp}] [${level}] ${message}`, ...optionalParams);
    }
  }
  // In production, you might want to send logs to a remote service here.
};

export const logger = {
  info: (message: string, ...optionalParams: any[]) => log('INFO', message, ...optionalParams),
  warn: (message: string, ...optionalParams: any[]) => log('WARN', message, ...optionalParams),
  error: (message: string, ...optionalParams: any[]) => log('ERROR', message, ...optionalParams),
};
