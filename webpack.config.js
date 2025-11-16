const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');

module.exports = {
    entry: 'index.js',
    output: {
        filename: 'bundle.[contenthash].js', // хешування імен файлів
        path: path.resolve(__dirname, 'dist'),
        assetModuleFilename: 'assets/[name].[hash][ext][query]'
    },
    module: {
        rules: [
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader'] // інтеграція CSS
            },
            {
                test: /\.(woff|woff2|eot|ttf|otf)$/i, // локальні шрифти
                type: 'asset/resource',
                generator: {
                    filename: 'fonts/[name].[hash][ext]'
                }
            },
            {
                test: /\.(png|jpg|jpeg|gif|svg)$/i, // зображення
                type: 'asset/resource',
                generator: {
                    filename: 'images/[name].[hash][ext]'
                }
            }
        ]
    },
    plugins: [
        new CleanWebpackPlugin(),
        new HtmlWebpackPlugin({
            template: './src/index.html'
        })
    ],
    devServer: {
        static: './dist',
        open: true,
        hot: true
    },
    optimization: {
        splitChunks: {
            chunks: 'all' //
        }
    }
};
