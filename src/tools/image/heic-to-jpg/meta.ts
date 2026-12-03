import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'convert',
  icon: [
    'M5 2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z',
    'M7 19h2',
    'M5 14l2-2.5 2 2 1-1 1 1',
    'M15 12h6',
    'M19 9.5l2.5 2.5-2.5 2.5',
  ],
  text: {
    ko: {
      name: 'HEIC JPG 변환',
      summary: '아이폰 HEIC 사진을 JPG로 바꿉니다',
      title: 'HEIC JPG 변환 - 아이폰 사진을 JPG로, 업로드 없이',
      description:
        '윈도우에서 열리지 않는 아이폰 HEIC·HEIF 사진을 JPG로 바꿉니다. 여러 장을 한 번에 변환해 ZIP으로 받거나, 필요한 사진만 따로 저장하세요. 사진은 내 기기에서 처리됩니다.',
    },
    en: {
      name: 'HEIC to JPG',
      summary: 'Convert iPhone HEIC photos to JPG',
      title: 'HEIC to JPG converter for iPhone photos',
      description:
        'Turn HEIC or HEIF photos into JPGs you can open on Windows or attach to a form. Convert a batch on your device and save individual photos or one ZIP.',
    },
  },
  related: ['image/convert', 'pdf/from-image', 'image/compress'],
  flow: { from: { kind: 'heic', count: 2 }, to: { kind: 'jpg', count: 2 } },
  // 결과를 내려받지 않고 바로 넘길 도구 (docs/foundations/tool-chaining)
  sendTo: ['pdf/from-image'],
});
