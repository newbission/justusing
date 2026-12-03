import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'convert',
  icon: ['M4 4h16v16H4z', 'M4 8h16', 'M4 16h16', 'M8 4v4', 'M16 16v4', 'M9.5 10.5v3l2.5-1.5z'],
  text: {
    ko: {
      name: '동영상 장면 캡처',
      summary: '동영상 장면을 JPG·PNG 사진으로 저장합니다',
      title: '동영상 장면 캡처 - 한 장만 저장하거나 일정 간격으로 추출',
      description:
        '재생 막대 없이 동영상의 원래 크기로 장면을 저장하세요. 한 장은 JPG나 PNG로, 지정한 구간에서 1초마다 뽑은 여러 장은 ZIP으로 받을 수 있습니다.',
    },
    en: {
      name: 'Video Frame Capture',
      summary: 'Save video frames as JPG or PNG images',
      title: 'Save a video frame as JPG or PNG, or capture at intervals',
      description:
        'Save one full-resolution still without playback controls, or capture frames at intervals such as every second and download the sequence as a ZIP.',
    },
  },
  related: ['video/to-gif', 'image/crop'],
  flow: { from: { kind: 'mp4' }, to: { kind: 'jpg', count: 3 } },
  // 결과를 내려받지 않고 바로 넘길 도구 (docs/foundations/tool-chaining)
  sendTo: ['image/crop', 'image/remove-bg', 'pdf/from-image'],
});
