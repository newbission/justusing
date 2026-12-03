import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'edit',
  icon: ['M3 4h18v11H3z', 'M10 7.5v4l3.5-2z', 'M3 19.5h18', 'M7 17.5v4', 'M17 17.5v4'],
  text: {
    ko: {
      name: '동영상 자르기',
      summary: '앞뒤를 잘라 원하는 구간만 남깁니다',
      title: '동영상 자르기 - 앞뒤를 잘라 원하는 구간만 저장',
      description:
        'MP4·MOV·WebM·MKV에서 남길 구간을 고르세요. 원래 화질을 유지하는 빠른 자르기와 선택한 장면에서 정확히 시작하는 자르기 중 고를 수 있습니다.',
    },
    en: {
      name: 'Trim Video',
      summary: 'Cut the start and end to keep one part',
      title: 'Trim a video to keep just the clip you need',
      description:
        'Set the start and end of an MP4, MOV, WebM or MKV clip. Use the fast cut to keep the original quality, or choose a precise cut to start on a specific frame.',
    },
  },
  related: ['video/compress', 'video/extract-audio'],
  flow: { from: { kind: 'mp4', mark: 'video' }, to: { kind: 'mp4', mark: 'trim' } },
});
