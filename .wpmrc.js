module.exports = {
    allowBranch: ['master', 'v*', 'release-auto-*'],
    bumpFiles: ['package.json', 'packages/planet/package.json'],
    tagPrefix: '',
    commitAll: true,
    skip: {
        confirm: true
    },
    header: 'Changelog\nAll notable changes to ngx-planet will be documented in this file.\n',
    hooks: {
        prepublish: 'pnpm run build',
        postreleaseBranch: 'git add .'
    }
};
