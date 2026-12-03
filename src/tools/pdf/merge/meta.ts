import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'pages',
  icon: ['M4 4l8 7 8-7', 'M12 11v9', 'M8.5 16.5 12 20l3.5-3.5'],
  text: {
    ko: {
      name: 'PDF 합치기',
      summary: '여러 PDF를 원하는 순서로 하나로 합칩니다',
      title: '무료 PDF 합치기 - 필요한 페이지만 골라 원하는 순서로',
      description:
        '여러 PDF에서 표지나 빈 쪽을 빼고 필요한 페이지만 한 파일로 합칩니다. 저장하기 전에 쪽 순서를 미리 볼 수 있고, 문서는 기기 안에서 처리됩니다.',
    },
    en: {
      name: 'Merge PDF',
      summary: 'Combine several PDFs into one, in order',
      title: 'Merge PDFs for free and choose which pages to keep',
      description:
        'Combine PDFs into one file on your device. Leave out blank pages or extra covers, rearrange individual pages and preview the final order before saving.',
    },
  },
  related: ['pdf/split', 'pdf/organize'],
  flow: { from: { kind: 'pdf', count: 3 }, to: { kind: 'pdf' } },
});
