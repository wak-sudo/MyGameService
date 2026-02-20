const path = require('path');

module.exports = [
    {
        output: {
            filename: './bundles/roomListClientBundle.js',
            path: path.resolve(__dirname, '.'),
            library: {
                name: 'roomListClientLib',
                type: 'var',
            },
        },
        entry: './jsBuild/RoomList.js',
        mode: 'development',
    },

    {
        output: {
            filename: './bundles/gameClientBundle.js',
            path: path.resolve(__dirname, '.'),
            library: {
                name: 'gameClientLib',
                type: 'var',
            },
        },
        entry: './jsBuild/GameClient.js',
        mode: 'development',

    },

    {
        output: {
            filename: './bundles/errorBundle.js',
            path: path.resolve(__dirname, '.'),
            library: {
                name: 'errorLib',
                type: 'var',
            },
        },
        entry: './jsBuild/Error.js',
        mode: 'development',

    },


];