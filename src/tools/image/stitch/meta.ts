import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'edit',
  icon: ['M6 3h12v7H6z', 'M6 14h12v7H6z', 'M3 12h18'],
  text: {
    ko: {
      name: '이미지 이어 붙이기',
      summary: '캡처 여러 장을 긴 이미지 하나로 잇습니다',
      title: '스크린샷 이어 붙이기 - 겹친 부분을 잘라 긴 이미지로',
      description:
        '스크롤하며 찍은 화면을 한 장으로 합칩니다. 겹친 부분과 반복되는 상단 막대를 찾아 주면 미리보기에서 잘라낼 범위를 고쳐 이미지나 PDF로 저장하세요.',
    },
    en: {
      name: 'Stitch Images',
      summary: 'Join screenshots into one long image',
      title: 'Stitch overlapping screenshots into one long image',
      description:
        'Join screenshots of a scrolling page. Preview where they overlap, trim repeated headers and adjust each join before saving the result as an image or PDF.',
    },
  },
  related: ['image/resize', 'pdf/from-image'],
  flow: { from: { kind: 'png', count: 3, mark: 'lines' }, to: { kind: 'png', mark: 'stitch' } },
});
