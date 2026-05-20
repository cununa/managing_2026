# Git & GitHub Pages 셋업 가이드

managing_2026 레포에 처음 업로드할 때 한 번만 실행하면 됩니다.

---

## 1. 터미널을 열고 폴더로 이동

Windows PowerShell 또는 cmd:
```powershell
cd C:\Claude\Projects\managing
```

---

## 2. Git 초기화 & 원격 연결

처음 한 번만 실행:
```bash
git init
git add .
git commit -m "first: 일월팀 LH 관리 허브 초안 (2026-05-21)"
git branch -M main
git remote add origin https://github.com/cununa/managing_2026.git
git push -u origin main
```

> 처음 push 시 GitHub 로그인 필요할 수 있습니다.
> GitHub Personal Access Token이 필요하면:
> https://github.com/settings/tokens → Generate new token (classic) → repo 권한 체크

---

## 3. GitHub Pages 활성화

1. https://github.com/cununa/managing_2026 접속
2. **Settings** 탭 → 좌측 **Pages**
3. **Source** 섹션:
   - Branch: `main`
   - Folder: `/ (root)`
   - **Save**
4. 1~2분 후 다음 URL에 접속:
   ```
   https://cununa.github.io/managing_2026/
   ```

이 URL을 팀원에게 공유하면 됩니다.

---

## 4. 이후 업데이트할 때 (간단)

파일을 수정한 뒤:
```bash
cd C:\Claude\Projects\managing
git add .
git commit -m "update: 업무리스트 5/22 진행상황 반영"
git push
```

푸시하면 1~2분 후 라이브 사이트에 자동 반영됩니다.

---

## 5. 자주 쓰는 명령어 치트시트

| 작업 | 명령어 |
|---|---|
| 현재 상태 확인 | `git status` |
| 변경 사항 추가 | `git add .` |
| 커밋 | `git commit -m "메시지"` |
| 깃허브에 올리기 | `git push` |
| 깃허브에서 받아오기 | `git pull` |
| 로그 보기 | `git log --oneline -10` |

---

## 6. 안전 팁

- **Private 레포 권장**: Settings → General → Danger Zone → Change repository visibility → Private
- Private이면 GitHub Pages는 GitHub Pro 플랜이 필요합니다 (월 $4)
- 무료로 가고 싶다면 Public 유지 + 민감 정보 미게재 (현재 명함의 휴대폰 번호 등은 외부 공개 부적절 → Private 권장)

---

*Last updated: 2026-05-21*
