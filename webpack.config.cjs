const path = require('path');

module.exports = {
  mode: 'development', // Add this! Use 'production' when you're ready to launch
  entry: './src/app.js',
  output: {
    filename: 'app.js',
    path: path.resolve(__dirname, 'assets', 'scripts'),
    publicPath: 'assets/scripts/', // VERY IMPORTANT for lazy loading chunks
  },
};
