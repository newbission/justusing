import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'optimize',
  icon: [
    'M5 3h14v11H5z',
    'M10.5 6.5v4l3.5-2z',
    'M2 19.5h6',
    'M6 17.5l2 2-2 2',
    'M22 19.5h-6',
    'M18 17.5l-2 2 2 2',
  ],
  text: {
    ko: {
      name: '동영상 용량 줄이기',
      summary: '해상도·화질을 낮춰 동영상 용량을 줄입니다',
      title: '동영상 용량 줄이기 - 목표 용량이나 해상도로 압축',
      description:
        '첨부할 동영상의 목표 용량을 MB로 입력하거나 해상도와 화질을 직접 고르세요. 저장 전에 예상 용량을 확인할 수 있고, 원본 영상은 기기에 남습니다.',
    },
    en: {
      name: 'Compress Video',
      summary: 'Make videos smaller by resolution or quality',
      title: 'Compress video to a target file size or resolution',
      description:
        'Set a target size in MB for an attachment, or choose the resolution and quality yourself. Check the estimated size before compressing the video on your device.',
    },
  },
  related: ['video/trim', 'video/extract-audio'],
  flow: { from: { kind: 'mp4', mark: 'video' }, to: { kind: 'mp4', mark: 'video', small: true } },
});
