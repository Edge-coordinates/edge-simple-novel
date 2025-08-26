// FontSizeController.tsx
import { useEffect, useMemo, useState } from "react";
import { applyFontSizeOverride, clearFontSizeOverride, loadFontSize, saveFontSize } from "./fontSizeOverride.ts";

type Props = {
    selector: string; // 要覆盖的选择器
    storageKey?: string; // 本地存储 key（可选）
    defaultSize?: string; // 默认字号
    candidates?: (number | string)[]; // 可选字号，number 会自动加 px
    unit?: "px" | "rem" | "em"; // 当 candidates 给的是 number 时使用的单位
    styleId?: string;
    important?: boolean;
};

export default function FontSizeController({
    selector,
    storageKey = `fs:${selector}`,
    defaultSize = "18px",
    candidates = [14, 16, 18, 20, 22],
    unit = "px",
    styleId,
    important,
}: Props) {
    const normalized = useMemo(
        () => candidates.map((c) => typeof c === "number" ? `${c}${unit}` : (c as string)),
        [candidates, unit],
    );

    const [size, setSize] = useState<string>(() => {
        return loadFontSize(storageKey) ?? defaultSize;
    });

    useEffect(() => {
        applyFontSizeOverride({ selector, size, styleId, important });
        saveFontSize(storageKey, size);
    }, [selector, size, storageKey, styleId, important]);

    return (
        <div className="inline-flex items-center gap-2 rounded-lg border px-3 py-2">
            <label className="opacity-70">字体:</label>
            <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="rounded-md border px-2 py-1"
            >
                {normalized.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <button
                className="ml-2 rounded-md border px-2 py-1"
                onClick={() => {
                    setSize(defaultSize);
                    if (!storageKey) clearFontSizeOverride(styleId);
                }}
            >
                重置
            </button>
        </div>
    );
}
