module.exports = {
    allowBranch: ['master', 'v*'],
    bumpFiles: ['package.json', 'packages/planet/package.json'],
    tagPrefix: '',
    commitAll: true,
    header: 'Changelog\nAll notable changes to ngx-planet will be documented in this file.\n',
    hooks: {
        prepublish: 'pnpm run build',
        postreleaseBranch: 'git add .'
    }
};
