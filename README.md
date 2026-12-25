# 자람 서재

동기부여·자기계발 유튜브 채널의 영상을 하나씩 요약하고, 사실을 확인하고, 한 권의 책처럼 엮은 웹페이지입니다.

- 웹페이지: https://dasibit.github.io/jaram/
- English: https://dasibit.github.io/jaram/?lang=en (화면 맨 위의 `한국어 / English`로도 바꿀 수 있습니다)
- 담은 채널: 동기부여학과, 짧은명언:AWAKE, 하와이 대저택, 스터디언 (계속 추가 중)

## 파일

| 파일 | 내용 |
| --- | --- |
| `index.html`, `style.css`, `app.js` | 화면 |
| `book.json` | 책 본문과 사실 확인 |
| `videos.json` | 영상별 요약 |
| `books.json` | 책 정리: 『불변의 법칙』(서문과 23가지 법칙), 『퓨처 셀프』(위협 7, 진실 7, 단계 7), 『누가 내 치즈를 옮겼을까?』(모임, 이야기 9꼭지, 토론) |
| `people.json`, `channels.json`, `stat.json` | 인물, 채널, 통계 |
| `refs.json` | 연구와 통계 자료 출처 |
| `*.en.json` | 위 자료의 영어 번역. 영어를 고를 때만 불러옵니다 |

빌드 과정 없이 파일을 그대로 올리면 열립니다. 내 컴퓨터에서 볼 때는 이 폴더에서 `python3 -m http.server`를 실행한 뒤 `http://localhost:8000`을 엽니다.

영상의 저작권은 각 채널과 원저작자에게 있습니다. 이 저장소는 요약과 해설만 담은 비공식 정리본입니다.
