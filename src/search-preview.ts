import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { siteUrl } from './site.config';

export interface SearchPreview {
  url: string;
  width: number;
  height: number;
  alt: string;
}

/** 메신저도 읽을 수 있는 JPEG를 빌드하고, 검색 메타데이터에는 절대 주소만 넣는다. */
export async function searchPreview(art: {
  src: ImageMetadata;
  alt: string;
}): Promise<SearchPreview> {
  const { src, alt } = art;
  const image = await getImage({ src, format: 'jpeg', quality: 88, background: '#f3f4f1' });
  return { url: new URL(image.src, siteUrl).href, width: src.width, height: src.height, alt };
}
