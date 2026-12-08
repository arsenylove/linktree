# 링크트리 v1.0

화이트 테마 링크 모음 사이트. 깃허브 토큰으로 사이트 안(admin.html)에서 바로 수정·저장해요.

## 파일
- `index.html` — 방문자가 보는 링크 페이지
- `admin.html` — 관리실 (토큰으로 로그인해서 수정)
- `data.json` — 링크 데이터 (관리실에서 저장하면 자동으로 바뀜)
- `style.css`, `crypto.js` — 디자인 / 암호화

## 아이패드로 올리기
1. **저장소 만들기** — github.com → 오른쪽 위 `+` → New repository → 이름 입력(예: `links`) → **Public** → Create
2. **파일 올리기** — 파일 앱에서 ZIP을 탭해 압축 풀기 → 저장소에서 `Add file` → `Upload files` → 폴더 *안의* 파일 6개를 모두 선택해 올리기 → Commit changes
3. **사이트 켜기** — 저장소 `Settings` → `Pages` → Branch를 `main` / `(root)` 로 → Save
   1~2분 뒤 `https://아이디.github.io/links/` 에서 열려요.
4. **토큰 만들기** — 프로필 사진 → Settings → 맨 아래 Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token
   - Repository access: **Only select repositories** → 이 저장소만
   - Permissions → Repository permissions → **Contents: Read and write**
   - 만든 토큰(`github_pat_…`)은 한 번만 보이니 복사해 두기
5. **관리실 들어가기** — `https://아이디.github.io/links/admin.html` → 아이디·저장소 이름은 자동으로 채워져요 → 토큰 붙여넣기 → 들어가기

## 비밀번호
- **사이트 전체 잠금**: 관리실 맨 아래에서 켜기. 이름·소개·링크 제목까지 전부 암호화돼요. 한 번 열면 그 창을 닫기 전까지는 다시 묻지 않아요.
- **링크별 잠금**: 링크마다 "이 링크에 비밀번호 걸기". 버튼 이름과 힌트는 보이고, 주소만 암호화돼요. 비밀번호가 맞으면 버튼이 진짜 링크로 바뀌어요.
- 둘 다 같이 쓸 수 있어요.

## 알아 두기
- 저장 후 사이트에 반영되기까지 1분 정도 걸려요.
- 비밀번호는 데이터를 실제로 암호화하는 방식이라, **비밀번호를 잊으면 주소를 되살릴 수 없어요.** 관리실에서 주소를 새로 입력하면 다시 설정할 수 있어요.
- 저장소가 공개라 `data.json` 파일 자체는 누구나 볼 수 있지만, 잠긴 부분은 암호문이라 읽을 수 없어요. 대신 너무 짧은 비밀번호(숫자 4자리 등)는 시간을 들이면 풀릴 수 있으니 중요한 링크엔 조금 긴 비밀번호를 쓰세요.
- `admin.html`은 누구나 열 수 있지만 토큰이 없으면 아무것도 바꿀 수 없어요. 토큰은 절대 남에게 보여주지 마세요.
- 링크 삭제 버튼을 누르면 확인 창이 떠요.
