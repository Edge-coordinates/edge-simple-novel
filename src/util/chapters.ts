// src/lib/chapters.ts
type HeaderItem = { kind: "header" | "item"; title: string };
type NavItem = { kind: "item"; segment: string; title: string };
export type NavigationItem = HeaderItem | NavItem;

export type ChapterMeta = {
    chapterId: number;
    filePath: string; // 例如 "/舍得门/00 序章.md"
    fileName: string; // 例如 "00 序章.md"
    title: string; // 例如 "00 序章"
    url: string; // 例如 "/book/舍得门/read/0"
};

export type ChapterIndex = {
    bookId: string;
    chapters: ChapterMeta[];
    byId: Map<number, ChapterMeta>;
    byUrl: Map<string, ChapterMeta>; // "/book/<bookId>/read/<id>" -> meta
};

// —— 工具：自然排序（支持 "00", "01", "2", "10"... 数字靠前）——
function naturalCompare(a: string, b: string) {
    return a.localeCompare(b, "zh-Hans-CN", { numeric: true, sensitivity: "base" });
}

// —— 工具：从文件名生成展示标题（去掉扩展名）——
function filenameToTitle(fileName: string) {
    return fileName.replace(/\.[^.]+$/, ""); // 去掉 .md
}

// —— 核心：构建章节索引 ——
// 约定：所有书的章节都在工程根的一级目录里：/<bookId>/*.md
export async function buildChapterIndex(bookId: string): Promise<ChapterIndex> {
    // 1) 收集全站 md 清单（懒加载，不把内容打进包里）
    //    提示：如果你的 md 在 /public 下，请改成 "/**/*.md"
    const allMd = import.meta.glob<string>("/**/*.md", { as: "raw", eager: false });

    console.log("allMd", allMd);

    // 2) 过滤出该 bookId 目录下的 md
    const entries = Object.keys(allMd).filter((p) => p.includes(`/booksource/${bookId}/`));

    console.log("entries", entries);

    // 3) 对文件名做自然排序
    const sorted = entries.sort((p1, p2) => {
        const f1 = p1.split("/").pop() ?? p1;
        const f2 = p2.split("/").pop() ?? p2;
        return naturalCompare(f1, f2);
    });

    // 4) 生成 ChapterMeta 列表并编号 chapterId
    const chapters: ChapterMeta[] = sorted.map((filePath, idx) => {
        const fileName = filePath.split("/").pop() ?? filePath;
        const title = filenameToTitle(fileName);
        const url = `/book/${bookId}/read/${idx}`;
        return { chapterId: idx, filePath, fileName, title, url };
    });

    // 5) 快速映射
    const byId = new Map<number, ChapterMeta>();
    const byUrl = new Map<string, ChapterMeta>();
    chapters.forEach((m) => {
        byId.set(m.chapterId, m);
        byUrl.set(m.url, m);
    });

    return { bookId, chapters, byId, byUrl };
}

// —— 生成导航：符合你的 NAVIGATION 结构 ——
// 只保留 header + item（无 icon），segment 使用规则路径
export async function buildBookNavigation(bookId: string): Promise<NavigationItem[]> {
    const index = await buildChapterIndex(bookId);
    let headerTitle = bookId + " 目录";
    const header: HeaderItem = { kind: "header", title: headerTitle };
    const items: NavItem[] = index.chapters.map((c) => ({
        kind: "item",
        segment: `/book/${bookId}/read/${c.chapterId}`,
        title: c.title,
    }));
    return [header, ...items];
}

// —— 读取具体章节内容（如果你需要在客户端加载 .md 原文）——
// 利用相同的 glob，再用具体路径去动态导入
export async function loadChapterContent(meta: ChapterMeta): Promise<string> {
    const loader = import.meta.glob<string>("/**/*.md", { as: "raw", eager: false });
    const fn = loader[meta.filePath];
    if (!fn) throw new Error(`File not found: ${meta.filePath}`);
    return await fn(); // 返回 md 文本
}

// —— 辅助：通过 chapterId 获取 url / 元信息 ——
export async function getChapterUrl(bookId: string, chapterId: number) {
    const idx = await buildChapterIndex(bookId);
    return idx.byId.get(chapterId)?.url ?? null;
}
