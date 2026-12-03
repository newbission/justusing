/**
 * 도구 카테고리. 카테고리 ID는 URL 첫 경로가 된다 (pdf → /pdf/).
 * 새 카테고리는 여기에 추가한다. 순서가 곧 화면 노출 순서다.
 * 카테고리 ID는 주소 첫 경로라 public/의 폴더(data·samples·vendor)나 다른 페이지(guide·en·brand 등)와
 * 겹치면 안 된다 (예: /data/는 글꼴·OCR 데이터 자리라 텍스트 도구는 text로 했다).
 */
import type { Locale } from '../i18n/locales';

export interface CategoryText {
  name: string;
  /** 검색 결과에 보이는 페이지 제목 (사이트 이름은 뒤에 붙는다) */
  title: string;
  description: string;
}

/** 카테고리 안의 도구 묶음. 목록 페이지에서 소제목으로 나눠 보여준다 */
export type SectionText = Record<Locale, string>;

export const CATEGORIES = {
  pdf: {
    text: {
      ko: {
        name: 'PDF',
        title: '무료 PDF 도구 - 합치기, 페이지 나누기, 용량 줄이기',
        description:
          '제출할 PDF를 하나로 합치거나 필요한 페이지만 골라 저장하세요. 파일이 너무 크면 압축할 수 있습니다. 문서를 서버에 올리지 않고 브라우저에서 작업합니다.',
      },
      en: {
        name: 'PDF',
        title: 'Free PDF tools to merge, split and compress files',
        description:
          'Combine documents into one PDF, save selected pages or compress a file for email. Work right in your browser without uploading your documents.',
      },
    },
    /** 순서가 곧 화면 순서다. 도구는 meta.ts의 section으로 들어간다 */
    sections: {
      view: { ko: '보기·추출', en: 'View & extract' },
      pages: { ko: '페이지 정리', en: 'Organize pages' },
      edit: { ko: '편집', en: 'Edit' },
      convert: { ko: '변환', en: 'Convert' },
      optimize: { ko: '최적화', en: 'Optimize' },
      security: { ko: '보안', en: 'Security' },
    },
  },
  image: {
    text: {
      ko: {
        name: '이미지',
        title: '무료 이미지 도구 - 사진 용량 줄이기, 크기 조절, HEIC 변환',
        description:
          '제출할 사진을 200KB 이하로 줄이거나 아이폰 HEIC 사진을 JPG로 바꾸세요. 원본을 업로드하지 않고 배경을 지우거나 증명사진 크기에 맞출 수도 있습니다.',
      },
      en: {
        name: 'Image',
        title: 'Free image tools to resize photos and convert HEIC to JPG',
        description:
          'Fit a photo under a 200 KB limit, convert an iPhone HEIC image to JPG or remove a background. Edit and save your photos without uploading them.',
      },
    },
    sections: {
      optimize: { ko: '용량·크기', en: 'Size' },
      convert: { ko: '변환', en: 'Convert' },
      edit: { ko: '편집', en: 'Edit' },
      photo: { ko: '사진 다듬기', en: 'Photo' },
    },
  },
  text: {
    text: {
      ko: {
        name: '텍스트·CSV',
        title: '무료 CSV 도구 - 엑셀 한글 깨짐 해결과 UTF-8 변환',
        description:
          '엑셀에서 CSV를 열면 한글이 깨지나요? 변환 전후를 미리 보고 엑셀용 UTF-8 파일로 저장하세요. 표의 내용은 내 기기에 남습니다.',
      },
      en: {
        name: 'Text & CSV',
        title: 'Free CSV tools to fix text encoding in Excel',
        description:
          'Fix accented names and other garbled text in a CSV. Compare the original with a preview, then save an Excel-ready UTF-8 copy without uploading your data.',
      },
    },
    sections: {
      encoding: { ko: '인코딩', en: 'Encoding' },
    },
  },
  video: {
    text: {
      ko: {
        name: '동영상',
        title: '무료 동영상 도구 - MP4 자르기, 용량 줄이기, GIF 만들기',
        description:
          'MP4의 앞뒤를 자르거나 공유하기 좋은 크기로 줄이세요. 원하는 장면을 GIF로 만들거나 소리만 따로 저장할 수 있습니다. 동영상은 서버에 전송되지 않습니다.',
      },
      en: {
        name: 'Video',
        title: 'Free video tools to trim MP4s, compress clips and make GIFs',
        description:
          'Trim the start or end of an MP4, make a clip small enough to share, or save a scene as a GIF. You can also extract just the audio. Your videos stay on your device.',
      },
    },
    sections: {
      edit: { ko: '편집', en: 'Edit' },
      optimize: { ko: '용량', en: 'Size' },
      convert: { ko: '변환·추출', en: 'Convert & extract' },
    },
  },
} as const satisfies Record<
  string,
  { text: Record<Locale, CategoryText>; sections: Record<string, SectionText> }
>;

export type CategoryId = keyof typeof CATEGORIES;

export function isCategoryId(id: string): id is CategoryId {
  return id in CATEGORIES;
}
