const config = {
  worker: {
    name: 'pyrih-competition',
    compatibilityDate: '2026-12-06',
    workersDev: true,
    previewUrls: false,
    observability: {
      logs: {
        enabled: true,
        headSamplingRate: 1,
        invocationLogs: true,
        persist: true,
      },
      traces: {
        enabled: false,
        headSamplingRate: 1,
        persist: true,
      },
    },
    assets: {
      notFoundHandling: '404-page',
    },
  },
};

export default config;
