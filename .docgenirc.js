/**
 * @type {import('@docgeni/core').DocgeniConfig}
 */
module.exports = {
    title: 'Planet',
    description: '微前端解决方案',
    docsDir: 'docs',
    locales: [
        {
            key: 'zh-cn',
            name: '中文'
        },
        {
            key: 'en-us',
            name: 'English'
        }
    ],
    defaultLocale: 'zh-cn',
    repoUrl: 'https://github.com/worktile/ngx-planet',
    logoUrl: 'assets/images/planet.png',
    theme: './.docgeni/theme',
    appearance: true,
    themeConfig: {
        layout: 'site',
        navbar: {
            nav: true,
            actions: true
        },
        toc: 'content',
        footer: 'Open-source MIT Licensed | Copyright © 2020-present<br />Powered by PingCode',
        search: {
            disable: false,
            provider: 'local'
        }
    },
    navs: [
        null,
        {
            title: '示例',
            path: 'http://planet-examples.ngnice.com',
            isExternal: true,
            locales: {
                'en-us': {
                    title: 'Examples'
                }
            }
        },
        {
            title: 'GitHub',
            path: 'https://github.com/worktile/ngx-planet',
            isExternal: true
        },
        {
            title: '更新日志',
            path: 'https://github.com/worktile/ngx-planet/blob/master/CHANGELOG.md',
            isExternal: true,
            locales: {
                'en-us': {
                    title: 'Changelog'
                }
            }
        }
    ]
};
