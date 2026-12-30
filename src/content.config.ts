import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 문구를 합성하지 않은 앱 화면 원본 (폭 720px, 높이 1224px 이상)
const screen = z.object({ src: z.string(), alt: z.string() }).strict();
const hexColor = z.string().regex(/^#[0-9a-fA-F]{6}$/);

// 앱 메타데이터 + 이용 흐름·이용 전 안내 본문. 작성 규칙은 AGENTS.md의 "앱 소개 페이지 디자인" 참고
// 파일 경로: src/content/apps/<slug>/<lang>.md  (id 예: "colorwalk/ko")
const apps = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/apps' }),
  schema: z
    .object({
      name: z.string(),
      tagline: z.string(),
      // 소개 페이지의 큰 문구. 없으면 tagline을 쓴다.
      headline: z.string().optional(),
      // 큰 문구 아래 한 문장
      lead: z.string().optional(),
      icon: z.string().optional(),
      video: z
        .object({
          // YouTube 영상 ID (watch?v= 뒤의 11자)
          youtubeId: z.string().regex(/^[\w-]{11}$/),
          poster: z.string(),
          duration: z.string().regex(/^\d+:\d{2}$/),
        })
        .strict()
        .optional(),
      // 영상이 없을 때 첫 화면에 놓을 화면 [왼쪽, 가운데, 오른쪽]. 없으면 기능 화면을 쓴다.
      heroScreens: z.array(screen).length(3).optional(),
      playStoreUrl: z.string().url().optional(),
      appStoreUrl: z.string().url().optional(),
      supportEmail: z.string().email(),
      status: z.enum(['released', 'preview', 'coming-soon']),
      availabilityNote: z.string().optional(),
      order: z.number().default(0),
      themeColor: hexColor.default('#6366f1'),
      // 기능 패널 배경 3색. 없으면 themeColor에서 만든다.
      panelColors: z.array(hexColor).length(3).optional(),
      // screen이 있는 기능 3개는 화면 패널로, 나머지는 목록으로 표시한다.
      features: z
        .array(
          z
            .object({
              title: z.string(),
              description: z.string(),
              screen: screen.optional(),
            })
            .strict(),
        )
        .default([]),
    })
    .strict()
    .superRefine((app, ctx) => {
      const screens = app.features.filter((f) => f.screen).length;
      const fail = (message: string) =>
        ctx.addIssue({ code: z.ZodIssueCode.custom, message });
      if (screens !== 0 && screens !== 3)
        fail(`화면(screen)이 있는 기능은 0개 또는 3개여야 합니다. 현재 ${screens}개입니다.`);
      if (app.status !== 'released' && (app.playStoreUrl || app.appStoreUrl))
        fail('스토어 링크는 출시 앱에만 넣습니다. 공개됐다면 status를 released로 바꾸세요.');
      if (app.status === 'released') {
        if (!app.playStoreUrl && !app.appStoreUrl)
          fail('출시 앱에는 playStoreUrl 또는 appStoreUrl이 필요합니다. 공개 전이면 status를 preview로 두세요.');
        if (screens !== 3) fail('출시 앱에는 화면(screen)이 있는 기능 3개가 필요합니다.');
      }
    }),
});

// 법적 문서 (개인정보처리방침, 이용약관, 결제·운영 정책)
// 파일 경로: src/content/legal/<slug>/<type>.<lang>.md  (id 예: "colorwalk/privacy.ko")
const legal = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/legal',
    // 기본 slug화는 "privacy.ko" → "privacyko"로 점을 지우므로 경로를 그대로 id로 사용
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z
    .object({
      title: z.string(),
      type: z.enum(['privacy', 'terms', 'ai', 'billing', 'operations']),
      status: z.enum(['published', 'draft']).default('published'),
      effectiveDate: z.coerce.date().optional(),
      lastUpdated: z.coerce.date().optional(),
    })
    .refine((doc) => doc.status === 'draft' || Boolean(doc.effectiveDate), {
      message: '시행 중인 법적 문서에는 effectiveDate가 필요합니다.',
    }),
});

// 지원 페이지 본문 (선택 사항 — 문서가 없는 앱은 기본 문의 안내만 표시된다)
// 파일 경로: src/content/support/<slug>/<lang>.md  (id 예: "colorwalk/ko")
const support = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/support' }),
  schema: z.object({
    lastUpdated: z.coerce.date().optional(),
  }),
});

export const collections = { apps, legal, support };
