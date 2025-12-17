declare global {
  interface Window {
    APP_CONFIG: {
      apiBaseUrl: string;
      [key: string]: any;
    };
  }
}

export {};
