import { seller } from '../lib/seller';

// 앱이 실행 중에 읽는 공개 규격. 항목 이름·URL을 바꾸면 이미 배포된 앱이 값을 읽지 못한다.
export function GET() {
  return new Response(JSON.stringify({ schemaVersion: 1, ...seller }), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
