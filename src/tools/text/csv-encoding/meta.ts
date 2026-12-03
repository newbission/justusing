import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'encoding',
  icon: [
    'M3 5h11v14H3z',
    'M3 10h11',
    'M3 14.5h11',
    'M7.5 5v14',
    'M17 8.5h5',
    'M20 6.5l2 2-2 2',
    'M22 15.5h-5',
    'M19 13.5l-2 2 2 2',
  ],
  text: {
    ko: {
      name: 'CSV 한글 깨짐 고치기',
      summary: 'CSV를 엑셀에서 한글이 깨지지 않게 바꿉니다',
      title: '엑셀 CSV 한글 깨짐 고치기 - UTF-8·CP949 변환',
      description:
        '엑셀에서 깨진 한글이 어떻게 바뀌는지 미리 보고, 글자가 맞으면 엑셀용 UTF-8(BOM)이나 CP949로 저장하세요. 여러 CSV를 한 번에 바꿀 수 있습니다.',
    },
    en: {
      name: 'Fix CSV Encoding',
      summary: 'Fix garbled text in CSV files for Excel',
      title: 'Fix garbled CSV text in Excel with UTF-8 encoding',
      description:
        'Preview the text before and after conversion, then save your CSV as UTF-8 with BOM for Excel. You can also choose the source encoding or convert several files at once.',
    },
  },
  related: ['pdf/extract-text'],
  flow: { from: { kind: 'csv', mark: 'garbled' }, to: { kind: 'csv', mark: 'table' } },
});
