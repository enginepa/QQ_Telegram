/*
 * Copyright (c) 2026 Engine
 * MIT License
 */

const GUILD_WEBVIEW_SELECTOR = 'webview#guild_web, webview.guild-webview';

/**
 * 管理腾讯频道 <webview> 的 Telegram CSS 注入、热更新与干净卸载。
 * 仅在包含 <webview> 的主窗口生效，兼容懒加载与频道内路由跳转。
 */
export function createGuildWebviewStylist() {
    let currentCss = '';
    let disposed = false;
    let observer = null;

    /** @type {Map<HTMLElement, { key: string | null, seq: number, onReload: () => void }>} */
    const tracked = new Map();

    const syncWebview = async (webview) => {
        const state = tracked.get(webview);
        if (!state || disposed) return;
        if (typeof webview.insertCSS !== 'function') return;

        const seq = ++state.seq;
        const prevKey = state.key;
        state.key = null;

        if (prevKey && typeof webview.removeInsertedCSS === 'function') {
            try {
                await webview.removeInsertedCSS(prevKey);
            } catch {
                // webview 可能已重载或尚未就绪，忽略旧 key 清理失败
            }
        }

        if (disposed || seq !== state.seq || !currentCss) return;

        try {
            const nextKey = await webview.insertCSS(currentCss);
            if (disposed || seq !== state.seq) {
                if (nextKey && typeof webview.removeInsertedCSS === 'function') {
                    void webview.removeInsertedCSS(nextKey).catch(() => {});
                }
                return;
            }
            state.key = nextKey || null;
        } catch {
            // webview 尚未完成 dom-ready 时会抛错，等待 dom-ready 事件自动补注
        }
    };

    const attachWebview = (webview) => {
        if (!webview || tracked.has(webview)) return;
        const onReload = () => {
            const state = tracked.get(webview);
            if (state) state.key = null;
            void syncWebview(webview);
        };
        tracked.set(webview, { key: null, seq: 0, onReload });
        webview.addEventListener('dom-ready', onReload);
        webview.addEventListener('did-navigate', onReload);
        void syncWebview(webview);
    };

    const scan = () => {
        if (disposed || typeof document === 'undefined') return;
        const found = document.querySelectorAll(GUILD_WEBVIEW_SELECTOR);
        for (const el of found) {
            attachWebview(el);
        }
        for (const [el, state] of tracked.entries()) {
            if (!el.isConnected) {
                el.removeEventListener('dom-ready', state.onReload);
                el.removeEventListener('did-navigate', state.onReload);
                tracked.delete(el);
            }
        }
    };

    const ensureObserver = () => {
        if (observer || disposed || typeof MutationObserver === 'undefined' || !document.body) {
            return;
        }
        observer = new MutationObserver(() => {
            scan();
        });
        observer.observe(document.body, { childList: true, subtree: true });
    };

    return {
        update(css) {
            if (disposed) return;
            currentCss = typeof css === 'string' ? css : '';
            ensureObserver();
            scan();
            for (const webview of tracked.keys()) {
                void syncWebview(webview);
            }
        },
        dispose() {
            if (disposed) return;
            disposed = true;
            currentCss = '';
            observer?.disconnect();
            observer = null;
            for (const [webview, state] of tracked.entries()) {
                webview.removeEventListener('dom-ready', state.onReload);
                webview.removeEventListener('did-navigate', state.onReload);
                if (state.key && typeof webview.removeInsertedCSS === 'function') {
                    void webview.removeInsertedCSS(state.key).catch(() => {});
                }
            }
            tracked.clear();
        },
    };
}
