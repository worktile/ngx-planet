import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ContentViewer, Footer, HeroAction, injectViewContext } from '@docgeni/template';

@Component({
    selector: 'planet-home',
    standalone: true,
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [ContentViewer, Footer],
    host: {
        class: 'planet-home'
    },
    template: `
        @if (homeMeta(); as home) {
            <section class="planet-hero">
                <div class="planet-hero__backdrop">
                    @if (banner(); as bannerSrc) {
                        <img class="planet-hero__banner" [src]="bannerSrc" alt="" />
                    }
                </div>
                <div class="planet-hero__inner">
                    <div class="planet-hero__content">
                        <span class="planet-hero__badge"><span class="planet-hero__badge-dot"></span>Angular Micro Frontend</span>
                        <h1 class="planet-hero__title">{{ heroTitle() }}</h1>
                        <p class="planet-hero__description">{{ heroDescription() }}</p>
                        <div class="planet-hero__actions">
                            @for (action of actions(); track action.text) {
                                <a
                                    class="planet-btn"
                                    [class.planet-btn--primary]="isPrimaryAction(action)"
                                    [class.planet-btn--outline]="!isPrimaryAction(action)"
                                    [href]="action.link">
                                    {{ action.text }}
                                </a>
                            }
                            <a
                                class="planet-btn planet-btn--ghost"
                                href="https://github.com/worktile/ngx-planet"
                                target="_blank"
                                rel="noopener">
                                GitHub
                            </a>
                        </div>
                        <div class="planet-hero__install">
                            <span class="planet-hero__install-prompt">$</span>
                            <code>npm i @worktile/planet --save</code>
                        </div>
                    </div>
                    <div class="planet-hero__highlights">
                        <div class="planet-highlight">
                            <strong>Angular Native</strong>
                            <span>与 Angular 路由、依赖注入和生命周期深度集成</span>
                        </div>
                        <div class="planet-highlight">
                            <strong>Production Ready</strong>
                            <span>支撑 PingCode 企业级产品稳定上线多年</span>
                        </div>
                        <div class="planet-highlight">
                            <strong>Full Featured</strong>
                            <span>预加载、沙箱隔离、应用通信与组件渲染</span>
                        </div>
                    </div>
                </div>
            </section>

            @if (features().length > 0) {
                <section class="planet-features">
                    <div class="planet-section-header">
                        <span class="planet-section-eyebrow">Why Planet</span>
                        <h2 class="planet-section-title">为复杂企业级应用而生的微前端框架</h2>
                        <p class="planet-section-description">
                            从路由同步到样式隔离，Planet 提供构建生产级 Angular 微前端架构所需的核心能力。
                        </p>
                    </div>
                    <div class="planet-features__grid">
                        @for (feature of features(); track feature.title) {
                            <article class="planet-feature">
                                <div class="planet-feature__icon">
                                    <img [src]="feature.icon" [alt]="feature.title" />
                                </div>
                                <h3 class="planet-feature__title">{{ feature.title }}</h3>
                                <p class="planet-feature__description" [innerHTML]="feature.description"></p>
                            </article>
                        }
                    </div>
                </section>
            }

            <section class="planet-start">
                <div class="planet-start__card">
                    <div class="planet-start__content">
                        <span class="planet-section-eyebrow">Get Started</span>
                        <h2 class="planet-section-title">几行配置，快速接入</h2>
                        <p class="planet-section-description">
                            安装 @worktile/planet，按照指南完成主应用与子应用的注册，即可开始体验 Angular 微前端开发。
                        </p>
                        @if (contentUrl(); as url) {
                            <div class="planet-start__docs">
                                <dg-content-viewer [url]="url" />
                            </div>
                        }
                    </div>
                    <div class="planet-start__links">
                        <a class="planet-link-card" href="/guides/getting-started">
                            <span class="planet-link-card__label">快速开始</span>
                            <span class="planet-link-card__text">从零搭建第一个 Planet 微前端应用</span>
                            <span class="planet-link-card__arrow">→</span>
                        </a>
                        <a class="planet-link-card" href="/guides/intro">
                            <span class="planet-link-card__label">核心概念</span>
                            <span class="planet-link-card__text">了解 Planet 的架构设计与使用场景</span>
                            <span class="planet-link-card__arrow">→</span>
                        </a>
                        <a class="planet-link-card" href="http://planet-examples.ngnice.com" target="_blank" rel="noopener">
                            <span class="planet-link-card__label">在线示例</span>
                            <span class="planet-link-card__text">查看包含完整功能的示例应用</span>
                            <span class="planet-link-card__arrow">→</span>
                        </a>
                    </div>
                </div>
            </section>

            <dg-footer />
        }
    `
})
export class PlanetHome {
    readonly view = injectViewContext();
    readonly homeMeta = this.view.homeMeta;

    readonly heroTitle = computed(() => this.view.homeMeta()?.hero?.title ?? 'Planet');
    readonly heroDescription = computed(() => this.view.homeMeta()?.hero?.description ?? '');
    readonly actions = computed<HeroAction[]>(() => this.view.homeMeta()?.hero?.actions ?? []);
    readonly features = computed(() => this.view.homeMeta()?.features ?? []);
    readonly banner = computed(() => {
        const banner = this.view.homeMeta()?.hero?.banner;
        if (!banner) {
            return null;
        }
        if (Array.isArray(banner)) {
            if (banner.length === 1) {
                return banner[0];
            }
            if (banner.length >= 2) {
                return this.view.isDark() ? banner[1] : banner[0];
            }
            return null;
        }
        return banner;
    });
    readonly contentUrl = computed(() => {
        const contentPath = this.view.homeMeta()?.contentPath;
        return contentPath ? this.view.getAssetsContentPath(contentPath) : null;
    });

    isPrimaryAction(action: HeroAction): boolean {
        return !action.btnType?.startsWith('outline');
    }
}
