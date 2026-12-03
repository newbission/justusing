import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'optimize',
  icon: ['M7 3h7l4 4v14H7z', 'M12.5 9.5v5', 'M10 12.5l2.5 2.5 2.5-2.5', 'M10 18h5'],
  text: {
    ko: {
      name: 'PDF 압축',
      summary: '안의 사진을 다시 저장해 용량을 줄입니다',
      title: 'PDF 용량 줄이기 - 글자는 그대로 두고 사진 압축하기',
      description:
        '사진이 많은 보고서나 스캔 PDF를 첨부하기 쉽게 줄입니다. 세 단계 중 압축 정도를 고르고 원본과 결과 용량을 비교하세요. 원래 검색되던 글자는 계속 검색하고 복사할 수 있습니다.',
    },
    en: {
      name: 'Compress PDF',
      summary: 'Shrink a PDF by re-saving its photos',
      title: 'Compress a PDF while keeping its text searchable',
      description:
        'Shrink photos inside a PDF without changing existing text or drawings. Choose a compression level and compare the file sizes before saving the smaller copy.',
    },
  },
  related: ['pdf/from-image', 'pdf/split'],
  flow: { from: { kind: 'pdf', mark: 'image' }, to: { kind: 'pdf', mark: 'image', small: true } },
});
