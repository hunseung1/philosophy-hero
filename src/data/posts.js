import { getCollection } from 'astro:content';
import { R } from './regions.js';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (p = '') => `${base}/${p}`;
export const fmt = (d) =>
  `${d.getUTCFullYear()}.${String(d.getUTCMonth() + 1).padStart(2, '0')}.${String(d.getUTCDate()).padStart(2, '0')}`;

// 모든 글을 최신순으로. 지역은 폴더 이름에서 읽습니다.
export async function getPosts() {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all
    .map((p) => {
      const region = p.id.split('/')[0];
      if (!R[region] || !p.id.includes('/')) {
        throw new Error(`"${p.id}" 글의 폴더가 지역 이름이 아닙니다. src/content/posts/<지역>/ 안에 넣어 주세요. 지역: ${Object.keys(R).join(', ')}`);
      }
      return { ...p, region, href: url(`posts/${p.id}/`) };
    })
    .sort((a, b) => b.data.date - a.data.date || a.id.localeCompare(b.id));
}

// 받침에 따라 "으로/로"를 붙입니다.
export const ro = (w) => {
  const c = w.charCodeAt(w.length - 1) - 0xac00;
  const jong = c >= 0 && c < 11172 ? c % 28 : 0;
  return w + (jong === 0 || jong === 8 ? '로' : '으로');
};
