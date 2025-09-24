export default ({ env }) => ({
  i18n: {
    enabled: true,
    config: {
      locales: env.array('I18N_LOCALES', ['en']),
      defaultLocale: env('I18N_DEFAULT_LOCALE', 'en'),
    },
  },
  
  // Image Upload Configuration
  upload: {
    config: {
      sizeLimit: 100 * 1024 * 1024, // 100MB
      breakpoints: {
        xlarge: 1920,
        large: 1000,
        medium: 750,
        small: 500,
        xsmall: 64
      },
    },
  },
});