const config = {
  worker: {
    name: 'pyrih-competition',
    compatibilityDate: '2026-12-06',
    workersDev: true,
    previewUrls: false,
    observability: {
      // Query strings are removed from logged/traced request URLs.
      redactQueryString: true,
      logs: {
        enabled: true,
        headSamplingRate: 1,
        invocationLogs: true,
        // Data minimization: keep live tailing but do not store request
        // logs; the static site has no server logic to debug from history.
        persist: false,
      },
      traces: {
        enabled: false,
        headSamplingRate: 1,
        persist: false,
      },
    },
    assets: {
      notFoundHandling: '404-page',
    },
  },
};

export default config;
