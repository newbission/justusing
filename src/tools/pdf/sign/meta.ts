import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'edit',
  icon: ['M3 20h18', 'M4 16c3-6 5-9 7-9 2 0 0 6 2 6s2-3 4-3 2 2 3 2'],
  text: {
    ko: {
      name: 'PDF 서명 넣기',
      summary: '그리거나 올린 서명을 PDF에 넣습니다',
      title: 'PDF에 서명 넣기 - 손으로 그리거나 서명 이미지 사용',
      description:
        '손가락이나 마우스로 서명하거나 종이에 쓴 서명 사진을 골라 PDF에 넣습니다. 위치와 크기를 맞춰 한 쪽이나 모든 쪽에 적용하세요. 문서와 서명은 기기에만 남습니다.',
    },
    en: {
      name: 'Sign PDF',
      summary: 'Draw or upload a signature and place it',
      title: 'Sign a PDF by drawing or adding a signature image',
      description:
        'Draw with a finger or mouse, or choose a photo of your signature. Resize it and place it on one page or every page. The PDF and signature stay on your device.',
    },
  },
  related: ['pdf/add-image', 'pdf/protect'],
  flow: { from: { kind: 'pdf' }, to: { kind: 'pdf', mark: 'sign' } },
});
