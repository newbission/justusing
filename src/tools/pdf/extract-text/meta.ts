import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'view',
  icon: ['M6 3h8l4 4v14H6z', 'M14 3v4h4', 'M9 12h6', 'M9 15h6', 'M9 18h4'],
  text: {
    ko: {
      name: 'PDF 글자 추출',
      summary: '글자를 뽑아 TXT로 받거나 복사합니다',
      title: 'PDF 텍스트 추출 - 필요한 글자 복사·전체 TXT 저장',
      description:
        'PDF에서 선택할 수 있는 글자를 한 화면에 모아 보여 줍니다. 필요한 문단만 복사하거나 쪽 구분을 담은 TXT 파일로 전체 내용을 저장하세요.',
    },
    en: {
      name: 'PDF to Text',
      summary: 'Pull out the text as TXT or copy it',
      title: 'Extract text from a PDF to copy or save as TXT',
      description:
        'Collect selectable text from every PDF page in one place. Copy a passage or download the full text as a TXT file with page markers.',
    },
  },
  related: ['pdf/view', 'pdf/to-image'],
  flow: { from: { kind: 'pdf' }, to: { kind: 'txt' } },
});
