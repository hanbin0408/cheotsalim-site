// 주택 임대차 중개보수 "법정 상한" 계산 (서울특별시 조례 기준, 부가세 별도)
// 근거: 공인중개사법 시행규칙 제20조 제5항 제1호(월세 환산), 서울특별시 주택 중개보수 등에 관한 조례(요율표)
// 기준일: 2026-12. 요율이 바뀌면 SEOUL_LEASE_BANDS만 고친다.
// 내부 단위는 모두 "원". 화면 입력(만 원)은 호출하는 쪽에서 × 10000 해서 넘긴다.

const SEOUL_LEASE_BANDS = Object.freeze([
  { below: 50_000_000, rate: 0.005, cap: 200_000 },
  { below: 100_000_000, rate: 0.004, cap: 300_000 },
  { below: 600_000_000, rate: 0.003, cap: null },
  { below: 1_200_000_000, rate: 0.004, cap: null },
  { below: 1_500_000_000, rate: 0.005, cap: null },
  { below: Infinity, rate: 0.006, cap: null },
]);

function assertWon(name, value) {
  if (!Number.isFinite(value) || value < 0 || !Number.isInteger(value)) {
    throw new RangeError(`${name}는 0 이상의 정수(원)여야 해요: ${value}`);
  }
}

// 거래금액 = 보증금 + 월세×100. 그 값이 5천만 원 미만이면 보증금 + 월세×70.
function leaseTransactionAmount(depositWon, monthlyRentWon) {
  assertWon("보증금", depositWon);
  assertWon("월세", monthlyRentWon);
  const by100 = depositWon + monthlyRentWon * 100;
  return by100 < 50_000_000 ? depositWon + monthlyRentWon * 70 : by100;
}

function seoulLeaseBrokerFeeCap(depositWon, monthlyRentWon) {
  const amount = leaseTransactionAmount(depositWon, monthlyRentWon);
  const band = SEOUL_LEASE_BANDS.find(b => amount < b.below);
  const byRate = Math.floor(amount * band.rate);
  const cap = band.cap === null ? byRate : Math.min(byRate, band.cap);
  return { amount, rate: band.rate, limit: band.cap, cap };
}

if (typeof module !== "undefined") {
  module.exports = { SEOUL_LEASE_BANDS, leaseTransactionAmount, seoulLeaseBrokerFeeCap };
}
