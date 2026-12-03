import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'photo',
  icon: [
    'M12 21c-4.5-5-7-8.2-7-11a7 7 0 0 1 14 0c0 2.8-2.5 6-7 11z',
    'M12 7.5a2.5 2.5 0 1 0 .01 0',
    'M4 4l16 16',
  ],
  text: {
    ko: {
      name: '사진 위치 정보 지우기',
      summary: '사진의 GPS 위치와 EXIF 정보를 지웁니다',
      title: '사진 위치 정보 지우기 - 화질 그대로 GPS·EXIF 삭제',
      description:
        '사진에 기록된 촬영 위치를 확인하고 공유하기 전에 지우세요. 날짜와 기기 정보를 남기거나 함께 지울 수 있고, 여러 사진도 다시 압축하지 않고 처리합니다.',
    },
    en: {
      name: 'Remove Photo Location',
      summary: 'Strip GPS and EXIF data without re-saving',
      title: 'Remove GPS location from photos without recompressing',
      description:
        'Check which photos contain GPS coordinates before sharing them. Remove the location and keep the date and camera details, or clear those details too.',
    },
  },
  related: ['image/compress', 'pdf/metadata'],
  flow: { from: { kind: 'jpg', mark: 'location' }, to: { kind: 'jpg', mark: 'photo' } },
});
