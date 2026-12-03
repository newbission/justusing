import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'convert',
  icon: ['M3 5h18v14H3z', 'M3 16l5-5 4 4 3-3 6 6', 'M17.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z'],
  text: {
    ko: {
      name: 'PDF를 이미지로',
      summary: '쪽을 JPG·PNG 이미지로 바꿉니다',
      title: 'PDF를 JPG·PNG로 변환 - 원하는 페이지만 이미지로 저장',
      description:
        '필요한 쪽을 골라 150 또는 300 DPI 이미지로 바꿉니다. 한 장은 JPG나 PNG로 바로 받고, 여러 장은 쪽 번호가 붙은 파일을 ZIP으로 받습니다.',
    },
    en: {
      name: 'PDF to Image',
      summary: 'Turn pages into JPG or PNG images',
      title: 'Convert PDF pages to JPG or PNG at 150 or 300 DPI',
      description:
        'Save a single PDF page as an image, or select several pages and download them in one ZIP. Choose JPG or PNG and set the resolution before converting.',
    },
  },
  related: ['pdf/extract-images', 'pdf/from-image', 'pdf/split'],
  flow: { from: { kind: 'pdf', count: 3 }, to: { kind: 'jpg', count: 3 } },
  // 결과를 내려받지 않고 바로 넘길 도구 (docs/foundations/tool-chaining)
  sendTo: ['image/compress', 'image/crop'],
});
