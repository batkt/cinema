// API_INTERNAL_URL буруу бол сайт build хийгдээд дараа нь хүсэлт бүр дээр ойлгомжгүй алдаа өгдөг: build дээр нь шалтгааныг хэлж зогсооно.
const EXAMPLE = 'жишээ нь http://103.236.194.46';
const PRIVATE_HOST = /^(localhost$|0\.0\.0\.0$|\[::1\]$|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.)/;

export function resolveApiUrl(env: Record<string, string | undefined> = process.env) {
  const raw = env.API_INTERNAL_URL?.trim();
  if (!raw) {
    if (env.VERCEL) throw new Error(`API_INTERNAL_URL тохируулаагүй байна: Vercel дээр API-н нийтийн хаягийг заавал бөглөнө (${EXAMPLE}).`);
    return 'http://localhost:4100';
  }
  if (!/^https?:\/\//.test(raw) || !URL.canParse(raw)) throw new Error(`API_INTERNAL_URL http:// эсвэл https://-ээр эхэлсэн бүтэн хаяг байх ёстой (${EXAMPLE}).`);
  if (env.VERCEL && PRIVATE_HOST.test(new URL(raw).hostname)) throw new Error(`API_INTERNAL_URL дотоод сүлжээний хаяг байна: Vercel түүнд хүрэхгүй. API-н нийтийн хаягийг бичнэ үү (${EXAMPLE}).`);
  return raw.replace(/\/+$/, '');
}
