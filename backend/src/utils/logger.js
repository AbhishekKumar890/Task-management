import { createLogger, format, transports, addColors } from 'winston';

const customColors = {
    error: 'red',
    warn: 'yellow',
    info: 'green',
    http: 'magenta',
    debug: 'cyan'
};

// Apply custom colors
addColors(customColors);

const logger = createLogger({
    level: 'debug',
    format: format.combine(
        format.colorize({ all: true }),
        format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        format.printf(({ timestamp, level, message }) => {
            return `[${timestamp}] ${level}: ${message}`;
        })
    ),
    transports: [
        new transports.Console(), // Only log to console
    ],
});

export default logger;
