# myeongjinleee.github.io

순수 HTML/CSS/JS 사이트입니다. 빌드 과정이 없습니다.

- `site/index.html`: 모든 글과 논문 목록. 내용은 여기서 고칩니다.
- `site/style.css`: 색과 글꼴. 맨 위 `--link`, `--title`이 강조색입니다.
- `site/assets/`: 사진, 논문 그림, CV PDF.

미리보기: `python -m http.server 8000 -d site` 실행 후 http://localhost:8000

`main`에 푸시하면 GitHub Actions가 `site/`를 `gh-pages` 브랜치로 배포합니다.

## 논문 프로젝트 페이지에 영상 넣기

`site/hybrid-garment/index.html` 맨 위의 `MEDIA`에 주소만 적으면 됩니다.

- YouTube 링크를 붙여넣거나, mp4를 `site/hybrid-garment/media/`에 넣고 `"media/파일이름.mp4"`로 적습니다.
- 빈 칸(`""`)은 공개 사이트에서 숨겨지고, 내 컴퓨터 미리보기에서만 점선 상자로 보입니다.
- 미리보기 주소 끝에 `?public`을 붙이면 방문자에게 보이는 모습을 볼 수 있습니다.
- GitHub은 100MB가 넘는 파일을 받지 않습니다. 긴 영상은 YouTube를 쓰세요.
