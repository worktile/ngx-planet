import { defineTheme } from '@docgeni/template';
import { PlanetHome } from './planet-home.component';

export default defineTheme({
    name: 'planet',
    extends: 'default',
    styles: ['./styles.scss'],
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
    outlets: {
        home: PlanetHome
    }
});
