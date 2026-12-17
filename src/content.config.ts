import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 글은 src/content/posts/<지역 폴더>/<파일 이름>.md 에 둡니다.
// 지역은 폴더 이름으로 정해지니 따로 적지 않아도 됩니다.
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    tags: z.array(z.string()).default([]),
    kind: z.string().optional(),   // 영지 글의 갈래: 시, 단편, 대화편 …
    draft: z.boolean().default(false), // true면 사이트에 안 보입니다
  }),
});

export const collections = { posts };
