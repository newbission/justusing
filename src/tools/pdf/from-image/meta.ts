import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'convert',
  icon: ['M6 3h8l4 4v14H6z', 'M14 3v4h4', 'M8.5 17l2.5-2.5 1.5 1.5 1.5-1.5 1.5 1.5'],
  text: {
    ko: {
      name: '이미지를 PDF로',
      summary: '사진·스캔 이미지를 PDF 하나로 묶습니다',
      title: '사진을 PDF로 변환 - JPG·PNG·HEIC 여러 장을 한 파일로',
      description:
        '휴대폰으로 찍은 서류를 원하는 순서로 묶어 한 장당 한 쪽인 PDF를 만듭니다. A4나 Letter 용지를 고르거나 각 사진 크기에 맞춰 저장하세요.',
    },
    en: {
      name: 'Image to PDF',
      summary: 'Turn photos and scans into one PDF',
      title: 'Convert JPG, PNG or HEIC photos into one PDF',
      description:
        'Turn photos or scans into a single PDF with one image per page. Reorder the pictures, then choose A4, Letter or a page size that fits each image.',
    },
  },
  related: ['pdf/to-image', 'pdf/merge'],
  flow: { from: { kind: 'jpg', count: 3 }, to: { kind: 'pdf' } },
  // 다른 도구 결과를 받는다 (여러 장, docs/foundations/tool-chaining)
  receives: { multiple: true },
});
