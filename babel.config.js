module.exports = function (api) {
  api.cache(true)

  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          alias: {
            '@assets': './assets',
            '@components': './components',
            '@data': './data',
            '@types': './types',
            '@customTypes': './customTypes',
            '@data': './data',
            '@hooks': './hooks'
          },
        },
      ],
    ],
  }
}