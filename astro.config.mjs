// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkBreaks from 'remark-breaks';
import remarkMath from 'remark-math';
import remarkCjkFriendly from 'remark-cjk-friendly';
import rehypeKatex from 'rehype-katex';

// GitHub Pages에 올릴 때는 배포 설정(.github/workflows/deploy.yml)이
// SITE와 BASE를 알아서 채워 줍니다. 내 컴퓨터에서는 둘 다 비워 둬도 됩니다.
export default defineConfig({
  site: process.env.SITE || undefined,
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
  markdown: {
    // 엔터 한 번도 줄바꿈으로 보이게 합니다(시를 붙여 넣을 때 편해요).
    // $...$ 수식은 KaTeX로 그립니다. **굵게** 바로 뒤에 한글 조사가 붙어도 굵게 보이게 합니다.
    processor: unified({ remarkPlugins: [remarkBreaks, remarkMath, remarkCjkFriendly], rehypePlugins: [rehypeKatex], remarkRehype: { footnoteLabel: '각주', footnoteBackLabel: '본문으로 돌아가기' } }),
    // ```mermaid 블록은 글 페이지에서 그림(도표)으로 바꿉니다.
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid', 'math'] },
  },
});
