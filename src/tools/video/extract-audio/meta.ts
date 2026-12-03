import { defineTool } from '../../types';

export default defineTool({
  status: 'live',
  section: 'convert',
  icon: [
    'M3 3h12v9H3z',
    'M8 5.5v4l3-2z',
    'M16 19.5a2.5 2.5 0 1 0-5 0a2.5 2.5 0 1 0 5 0',
    'M16 19.5V10l5-1.5',
  ],
  text: {
    ko: {
      name: '동영상 소리 추출',
      summary: '동영상의 소리만 M4A·WAV 파일로 뽑습니다',
      title: '동영상에서 음성 추출 - 원본 소리 꺼내기·WAV 저장',
      description:
        '강의나 회의 영상에서 소리만 파일로 받습니다. 원본이 AAC면 M4A, MP3면 MP3로 다시 인코딩하지 않고 꺼낼 수 있습니다. 편집용 WAV로도 저장할 수 있습니다.',
    },
    en: {
      name: 'Extract Audio from Video',
      summary: 'Save the sound of a video as M4A or WAV',
      title: 'Extract audio from a video in its original format or as WAV',
      description:
        'Save the audio from a lecture or meeting recording. Keep AAC as M4A or MP3 as MP3 without re-encoding, or choose WAV for editing.',
    },
  },
  related: ['video/trim', 'video/compress'],
  flow: { from: { kind: 'mp4', mark: 'video' }, to: { kind: 'm4a', mark: 'audio' } },
});
