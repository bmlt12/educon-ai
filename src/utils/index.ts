export const formatMessage = (message: string): string => {
    return message.trim().toLowerCase();
};

export const handleError = (error: Error): void => {
    console.error('An error occurred:', error.message);
};