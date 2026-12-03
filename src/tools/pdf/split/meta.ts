import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'pages',
  icon: ['M12 4v7', 'M12 11 4 20', 'M12 11l8 9', 'M4 15v5h5', 'M20 15v5h-5'],
  text: {
    ko: {
      name: 'PDF 나누기',
      summary: '쪽 범위대로 여러 파일로 나눕니다',
      title: 'PDF 나누기 - 원하는 페이지만 추출하거나 한 장씩 분리',
      description:
        '제출할 페이지만 골라 PDF 한 개로 저장하거나, 쪽 범위별로 여러 파일을 만듭니다. 한 장씩 나눈 파일은 ZIP으로 한 번에 받습니다.',
    },
    en: {
      name: 'Split PDF',
      summary: 'Split one PDF into files by page range',
      title: 'Split a PDF by page range or extract selected pages',
      description:
        'Pick just the pages you need and save them as one PDF. You can also split the document by range or save every page separately in a single ZIP download.',
    },
  },
  related: ['pdf/merge', 'pdf/organize'],
  flow: { from: { kind: 'pdf' }, to: { kind: 'pdf', count: 3 } },
});
