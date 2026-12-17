import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { transformAsync } from '@babel/core'

function coberturaIstanbul() {
  return {
    name: 'cobertura-e2e',
    enforce: 'pre',

    async transform(codigo, id) {
      const archivo = id.replaceAll('\\', '/')

      if (!/\/src\/.*\.(js|jsx)$/.test(archivo)) {
        return null
      }

      const resultado = await transformAsync(codigo, {
        filename: archivo,
        babelrc: false,
        configFile: false,

        presets: [
          ['@babel/preset-react', {
            runtime: 'automatic'
          }]
        ],

        plugins: [
          ['babel-plugin-istanbul', {
            include: [
              'src/**/*.js',
              'src/**/*.jsx'
            ],
            exclude: [],
            useInlineSourceMaps: false
          }]
        ],

        sourceMaps: true
      })

      return {
        code: resultado.code,
        map: resultado.map
      }
    }
  }
}

export default defineConfig(({ command, mode }) => {
  const cobertura = command === 'serve' && mode === 'e2e'

  return {
    base: command === 'build' ? '/biblioteca-shiro/' : '/',

    plugins: [
      ...(cobertura ? [coberturaIstanbul()] : []),
      react(),
      tailwindcss()
    ],

    server: {
      port: 5173,
      strictPort: true
    },

    build: {
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'apollo',
                test: /node_modules[\\/](@apollo|rxjs)[\\/]/
              },
              {
                name: 'graphql',
                test: /node_modules[\\/]graphql[\\/]/
              }
            ]
          }
        }
      }
    }
  }
})