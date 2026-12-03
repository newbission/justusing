import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'pages',
  icon: ['M4 4h6v6H4z', 'M14 4h6v6h-6z', 'M4 14h6v6H4z', 'M14 14h6v6h-6z'],
  text: {
    ko: {
      name: 'PDF 페이지 정리',
      summary: '쪽 순서를 바꾸고 필요 없는 쪽을 뺍니다',
      title: 'PDF 페이지 순서 바꾸기·삭제 - 미리 보며 정리하기',
      description:
        '페이지 미리보기를 끌어 순서를 바꾸고 빈 쪽을 빼세요. 잘못 지운 쪽은 다시 넣을 수 있고, 정리한 문서는 새 PDF로 저장됩니다.',
    },
    en: {
      name: 'Organize PDF',
      summary: 'Reorder pages or delete unwanted ones',
      title: 'Reorder and delete PDF pages',
      description:
        'Drag the page thumbnails into order, remove pages you do not need and restore any you took out by mistake. Save the result as a new PDF on your device.',
    },
  },
  related: ['pdf/rotate', 'pdf/merge'],
  flow: { from: { kind: 'pdf', count: 3 }, to: { kind: 'pdf', count: 3, mark: 'order' } },
});
