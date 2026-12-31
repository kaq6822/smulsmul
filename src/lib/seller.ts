import type { Lang } from './i18n';

/**
 * 판매자 정보의 유일한 기준. /seller.json(앱이 실행 중에 읽음), 지원 페이지, 푸터가 이 값을 쓴다.
 * 빈 문자열은 "아직 표시하지 않음"이며 화면은 그 줄을 숨긴다. 바꾸는 방법은 AGENTS.md의 "판매자 정보" 참고.
 */
export const seller = {
  name: '스물스물',
  representative: '강범준',
  businessNumber: '815-31-01725',
  mailOrderNumber: '2026-경기김포-6056',
  mailOrderAgency: '경기도 김포시',
  // 바꿀 때 아래 sellerEn.address도 함께 바꾼다.
  address: '경기도 김포시 조리미로 42, B동 2층 201호',
  phone: '070-8028-2415',
  email: 'smulsmul2020@gmail.com',
};

type Seller = typeof seller;

/** 영어 페이지 표기. 여기에 없는 항목은 seller 값을 그대로 쓴다. */
const sellerEn: Partial<Seller> = {
  name: 'smulsmul',
  representative: 'Beomjun Kang',
  address: '201, 2F, Bldg. B, 42 Jorimi-ro, Gimpo-si, Gyeonggi-do, Republic of Korea',
  phone: seller.phone.replace(/^0/, '+82-'),
};

if (Boolean(seller.address) !== Boolean(sellerEn.address))
  throw new Error('판매자 주소는 한국어와 영어를 함께 채우거나 함께 비워야 합니다 (src/lib/seller.ts).');

export function sellerInfo(lang: Lang): Seller {
  return lang === 'en' ? { ...seller, ...sellerEn } : seller;
}

/** 지원 문서 HTML의 {{seller.항목}}을 값으로 바꾼다. 값이 빈 항목이 있는 목록 줄은 통째로 지운다. */
export function fillSeller(html: string, lang: Lang): string {
  const info = sellerInfo(lang);
  const valueOf = (key: string) => {
    if (!Object.hasOwn(info, key)) throw new Error(`알 수 없는 판매자 정보 항목: ${key}`);
    return info[key as keyof Seller];
  };
  return html
    .replace(/<li>[^<]*\{\{seller\.(\w+)\}\}[^<]*<\/li>\n?/g, (line, key) =>
      valueOf(key) ? line : '',
    )
    .replace(/\{\{seller\.(\w+)\}\}/g, (_, key) =>
      key === 'email' ? `<a href="mailto:${info.email}">${info.email}</a>` : valueOf(key),
    );
}
