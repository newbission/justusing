import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'photo',
  icon: ['M5 3h14v18H5z', 'M12 7a3 3 0 1 1 0 6 3 3 0 0 1 0-6', 'M7.5 21v-1.5a4.5 4.5 0 0 1 9 0V21'],
  text: {
    ko: {
      name: '증명사진 만들기',
      summary: '얼굴을 찾아 여권 사진 규격으로 자릅니다',
      title: '증명사진 만들기 - 여권 사진 크기로 잘라 413×531 JPG 저장',
      description:
        '얼굴 위치와 기울기를 맞춰 사진을 한국 여권·주민등록증 사진 크기로 자릅니다. 온라인 제출용 413×531픽셀 JPG와 인화용 600 DPI 파일 중 필요한 것을 고르세요.',
    },
    en: {
      name: 'ID Photo Maker',
      summary: 'Crop a photo to Korean passport size',
      title: 'Korean passport photo maker for 35 × 45 mm photos',
      description:
        'Crop and straighten your photo using the face guide. Save a 413 × 531 pixel JPG for online applications or a 600 DPI file for printing.',
    },
  },
  related: ['image/resize', 'image/compress', 'pdf/from-image'],
  flow: { from: { kind: 'jpg', mark: 'photo' }, to: { kind: 'jpg', mark: 'photo', small: true } },
  // 다른 도구 결과를 받는다 (사진 한 장, docs/foundations/tool-chaining)
  receives: { multiple: false },
});
