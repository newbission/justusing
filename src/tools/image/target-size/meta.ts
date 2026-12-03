import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'optimize',
  // 바늘이 정한 눈금에서 멈춘 계기판 (정한 용량에 맞춘다)
  icon: [
    'M3 15a9 9 0 0 1 18 0',
    'M12 15l4.5-5.5',
    'M12 6v1.5',
    'M5.6 8.6l1.1 1.1',
    'M18.4 8.6l-1.1 1.1',
    'M3 18h18',
  ],
  text: {
    ko: {
      name: '이미지 용량 맞추기',
      summary: '사진을 200KB·1MB 이하로 맞춰 줄입니다',
      title: '이미지 용량 맞추기 - 사진 200KB·1MB 이하로 줄이기, 업로드 없이',
      description:
        '지원서에 사진을 첨부할 때 200KB나 1MB 같은 용량 상한을 정하세요. 사진 크기를 유지할지, 필요하면 가로·세로도 줄일지 고를 수 있습니다. 여러 장은 ZIP으로 받습니다.',
    },
    en: {
      name: 'Compress to Target Size',
      summary: 'Shrink photos under a limit like 200 KB',
      title: 'Compress photos to fit a 200 KB, 1 MB or custom limit',
      description:
        'Choose a file size limit for an application or attachment. Keep the image dimensions or allow smaller dimensions to meet the target. Download a batch as a ZIP.',
    },
  },
  related: ['image/compress', 'image/resize', 'image/id-photo'],
  flow: {
    from: { kind: 'jpg', count: 2, mark: 'photo' },
    to: { kind: 'jpg', count: 2, mark: 'photo', small: true },
  },
});
