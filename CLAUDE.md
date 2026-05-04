# Zettlink Web — 에이전트 지침

## 시스템 역할
vault `.md` 파일을 읽어 Next.js 15 SSG 정적 사이트를 생성하고 Vercel에 배포한다.
기능: 카드 목록, 태그·채널·소스 필터, Pagefind 키워드 검색, 상세 페이지, 대본 뷰어 (raw_path 있을 때만).

## 빌드 순서
```
prebuild: fetch-vault.mjs → git clone --depth 1 vault → content/
build:    Velite (webpack plugin 내) → Next.js SSG → out/
postbuild: npx pagefind --site out → out/pagefind/
```
로컬 개발: `.env.local`의 `VAULT_REPO_URL` 필요. 최초 실행 전 `node scripts/fetch-vault.mjs` 수동 실행.

## 데이터 계약 (vault frontmatter)
| 필드 | 타입 | 출처 |
|------|------|------|
| url, title, channel | string | frontmatter |
| upload_date, duration, date_saved | string | frontmatter |
| content_source | string | frontmatter |
| tags | string[] | frontmatter |
| raw_path | string? | frontmatter (상대 경로: `raw/{source_type}/YYYY-MM-DD_{slug}.txt`) |
| no_transcript | boolean? | frontmatter |
| body | markdown body | 렌더링 HTML (## 요약 + ## 인사이트 포함) |

## 핵심 규칙
1. **정적만**: `output: 'export'` 유지. 서버 함수, API route 추가 금지.
2. **raw_path 상대 경로**: 웹 빌드는 `content/{raw_path}` 로 대본 파일 조회. 절대 경로면 Vercel에서 깨짐.
3. **Pagefind**: `--site out` (`.next/` 아님). `output: 'export'`로 생성된 `out/` 디렉토리가 대상.
4. **FilterBar**: `useSearchParams()` → 반드시 `<Suspense>`로 감싸야 함 (Next.js 15 요구사항).
5. **새 source type**: 코드 변경 없음. vault에 새 폴더 추가 후 Redeploy하면 자동 감지됨.

## 환경변수
| 변수 | 용도 |
|------|------|
| `VAULT_REPO_URL` | vault git repo URL (로컬: `file:///path`, Vercel: `https://github.com/...`) |

## 완료 기준 (5가지)
1. `npm run dev` → 카드 목록 노출
2. 필터(태그/채널/소스) 클릭 → URL 쿼리 파라미터 변경 + 카드 필터링
3. 카드 클릭 → 상세 페이지 렌더링 (요약·인사이트 포함)
4. raw_path 있는 노트 → "대본 보기" 버튼 노출 + 클릭 시 대본 펼침
5. `npm run build` → `out/pagefind/` 생성 → 검색어 입력 시 결과 반환
