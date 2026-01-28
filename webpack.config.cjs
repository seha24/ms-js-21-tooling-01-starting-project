const path = require('path');

module.exports = {
  mode: 'development',
  entry: './src/app.js',
  output: {
    filename: 'app.js',
    path: path.resolve(__dirname, 'assets', 'scripts'),
    // This tells the browser where the "virtual" file lives
    publicPath: '/assets/scripts/',
  },
  devServer: {
    // 1. Tell it to find index.html in your root folder
    static: {
      directory: path.join(__dirname, './'),
    },
    // 2. This helps the browser find the lazy-loaded chunks
    devMiddleware: {
      publicPath: '/assets/scripts/',
    },
  },
};
