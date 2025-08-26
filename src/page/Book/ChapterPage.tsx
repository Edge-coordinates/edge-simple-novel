import { preserveFormattingPlugin } from "@/component/Form/preserveFormatPlugin.ts";
import MarkdownIt from "markdown-it";

import { buildChapterIndex, ChapterMeta, loadChapterContent } from "@/util/chapters.ts";
import { useEffect, useState } from "react";

const normalizeNewlines = (text: string): string => {
    return text.replace(/\r\n|\r|\n/g, "\n");
};

export const BookReadChapterPage: React.FC<{ bookId: string; chapterId: string }> = ({
    bookId,
    chapterId,
}) => {
    const [content, setContent] = useState("");

    useEffect(() => {
        let mounted = true;
        (async () => {
            // 1. 先拿到章节索引
            const index = await buildChapterIndex(bookId);
            const meta: ChapterMeta | undefined = index.byId.get(Number(chapterId));

            if (!meta) {
                setContent("章节不存在");
                return;
            }

            // 2. 用 loadChapterContent 读取对应文件内容
            const text = await loadChapterContent(meta);

            const normalizedText = normalizeNewlines(text);
            // 3. 设置到 state，触发渲染
            if (mounted) setContent(normalizedText);
            console.log("text", text);
        })();
        return () => {
            mounted = false;
        };
    }, [bookId, chapterId]);

    const md = new MarkdownIt({
        html: false,
        // html: true,
        linkify: true,
        breaks: true, // key: convert \n to <br>
        typographer: true,
    });

    md.use(preserveFormattingPlugin);

    const chapterHtml = md.render(content || "");

    return (
        <div>
            <div className="w-11/12 mx-auto">
                <div
                    id="markdown-chapter-content"
                    className="markdown-body p-4"
                >
                    <div dangerouslySetInnerHTML={{ __html: chapterHtml }} />
                </div>
            </div>
        </div>
    );
};
