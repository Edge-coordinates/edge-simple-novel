// fontSizeOverride.ts
type ApplyFontSizeOpts = {
    selector: string; // 需要被覆盖的 CSS 选择器
    size: string; // 例如 "16px" | "1rem"
    styleId?: string; // <style> 的 id，默认 'fs-overrides'
    important?: boolean; // 是否加 !important，默认 true
};

const DEFAULT_STYLE_ID = "fs-overrides";

function ensureStyleEl(id: string = DEFAULT_STYLE_ID): HTMLStyleElement {
    let el = document.getElementById(id) as HTMLStyleElement | null;
    if (!el) {
        el = document.createElement("style");
        el.id = id;
        // 尽量早点插入，减少首屏闪烁
        document.head.appendChild(el);
    }
    return el;
}

export function applyFontSizeOverride({
    selector,
    size,
    styleId = DEFAULT_STYLE_ID,
    important = true,
}: ApplyFontSizeOpts) {
    const el = ensureStyleEl(styleId);
    const bang = important ? " !important" : "";
    // 你也可以做多选择器合并，这里简单场景单条覆盖
    el.textContent = `${selector}{font-size:${size}${bang};}`;
}

export function clearFontSizeOverride(styleId: string = DEFAULT_STYLE_ID) {
    const el = document.getElementById(styleId);
    if (el) el.textContent = "";
}

export function saveFontSize(key: string, size: string) {
    try {
        localStorage.setItem(key, size);
    } catch {}
}

export function loadFontSize(key: string): string | null {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}
