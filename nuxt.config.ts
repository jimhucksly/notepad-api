import path from 'path';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },

  imports: { autoImport: true },

  devServer: {
    host: '127.0.0.1',
    port: 3000,
  },

  routeRules: {
    /* eslint-disable-next-line @typescript-eslint/naming-convention */
    '/api/test/**': {
      headers: {
        'access-control-allow-methods': 'get, post',
        'access-control-allow-origin': '*',
        'content-type': 'application/json;charset=utf-8',
      },
    },
  },

  vite: {
    resolve: {
      alias: {
        vue: path.resolve('./node_modules/vue'),
      },
    },
  },

  typescript: {
    tsConfig: {
      compilerOptions: {
        strictNullChecks: false,
        useUnknownInCatchVariables: false,
      },
      include: [
        '../utils/**/*'
      ],
    }
  }
})
