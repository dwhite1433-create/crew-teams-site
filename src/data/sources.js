// Public sources behind every statistic on the Field Workforce pages.
// Keep "as of" dates current. Review quarterly (WOTC status, OSHA penalties, ABC workforce figure).
export const SOURCES = {
  // Dec 30: the APA estimate (via a vendor blog) was dropped; no primary source could be found.
  nucleus: { t: 'Nucleus Research, as cited by Synerion, “Buddy Punching and Employee Time Theft Statistics”', u: 'https://blog.synerion.com/buddy-punching-and-employee-time-theft-statistics' },
  bls_cfoi: { t: 'U.S. Bureau of Labor Statistics, National Census of Fatal Occupational Injuries in 2023 (Dec 2024)', u: 'https://www.bls.gov/news.release/archives/cfoi_12192024.htm' },
  osha_pen: { t: 'OSHA, 2026 Annual Adjustments to OSHA Civil Penalties (May 21, 2026)', u: 'https://www.osha.gov/memos/2026-05-21/2026-annual-adjustments-osha-civil-penalties' },
  irs_7220: { t: 'IRS, Instructions for Form 7220, Prevailing Wage and Apprenticeship Verification and Corrections', u: 'https://www.irs.gov/instructions/i7220' },
  dol_whd: { t: 'U.S. Department of Labor, Wage and Hour Division news releases (FY2025 back-wage recoveries)', u: 'https://www.dol.gov/newsroom/releases?agency=57' },
  crs_wotc: { t: 'Congressional Research Service, R43729, The Work Opportunity Tax Credit (May 13, 2026)', u: 'https://www.everycrsreport.com/files/2026-05-13_R43729_ab1bd03cea785873d6fc358b07e7fde0d2d5254c.html' },
  wotc_cleared: { t: 'ClearedJobs, “The Work Opportunity Tax Credit and Cleared Veteran Hiring: Where It Stands in 2026” (26 U.S.C. 51(c)(4))', u: 'https://blog.clearedjobs.net/work-opportunity-tax-credit-cleared-veteran/' },
  wotc_bill: { t: 'The Shelby Report, “FMI Joins 473 Organizations Urging Congress to Extend WOTC” (Nov 2, 2026)', u: 'https://theshelbyreport.com/2026/11/02/fmi-joins-473-organizations-urging-congress-to-extend-wotc/' },
  wotc_kpmg: { t: 'KPMG, Work Opportunity Tax Credit overview', u: 'https://audit.kpmg.us/kpmg-us/content/dam/kpmg/pdf/2022/wotc-slipsheet.pdf' },
  wotc_elig: { t: 'Encompass, “What Are Work Opportunity Tax Incentives?” and Equifax WOTC overview (client data)', u: 'https://encompass.zendesk.com/hc/en-us/articles/115003808712-Work-Opportunity-Tax-Incentives' },
  doe_179d: { t: 'U.S. Department of Energy, 179D Energy Efficient Commercial Buildings Tax Deduction', u: 'https://www.energy.gov/eere/buildings/179d-commercial-buildings-energy-efficiency-tax-deduction' },
  r174a: { t: 'Anchin, “The Big Beautiful Bill: What It Means for the Construction Industry” (Section 174A)', u: 'https://www.anchin.com/news-press/the-big-beautiful-bill-what-it-means-for-the-construction-industry/' },
  abc: { t: 'Associated Builders and Contractors, 2026 workforce shortage analysis, via Construction Dive (Jan 2026)', u: 'https://www.constructiondive.com/trendline/recruiting-retention-and-training/337' },
  nahb: { t: 'NAHB Eye on Housing, “Nearly One in Three Construction Workers Are Hispanic” (Oct 2026)', u: 'https://eyeonhousing.org/2026/10/nearly-one-in-three-construction-workers-are-hispanic/' },
  bisnow_dc: { t: 'Bisnow, “Data Centers, Immigration Action Add To Construction Labor Shortage,” citing ABC (Jan 15, 2026)', u: 'https://www.bisnow.com/national/news/top-talent/without-100s-of-thousands-of-new-workers-construction-industry-faces-workforce-shortage-cliff-132728' },
  pwc_ai: { t: 'PwC, “The real risk to the AI economy: The engineering and construction labor crisis” (Jun 2026)', u: 'https://www.pwc.com/us/en/industries/industrial-products/library/ai-engineering-construction-labor-shortage.html' },
  agc_dc: { t: 'AGC and NCCER 2026 workforce survey, via Scripps News, “AI data center boom fueling a construction worker crunch” (Sep 2026)', u: 'https://www.abc15.com/politics/economy/ai-data-center-boom-fueling-a-construction-worker-crunch' },
  agc_90day: { t: 'Associated General Contractors of America and NCCER, 2026 Workforce Survey results, question 10 (813 responses; 17% reported no first-90-day turnover)', u: 'https://www.agc.org/sites/default/files/users/user21902/2026%20AGC%20WFS%20NCCER%20(3).pdf' },
  agc_newhires: { t: 'Associated General Contractors of America and NCCER, 2026 Workforce Survey (Sep 3, 2026)', u: 'https://www.agc.org/news/2026/09/03/construction-workforce-shortages-remain-acute-despite-soft-market-conditions-data-centers-strain' },
  bls_cfoi: { t: 'BLS, Census of Fatal Occupational Injuries, 2024', u: 'https://www.bls.gov/opub/ted/2026/fatal-work-injuries-declined-in-2024.htm' },
  io_capex: { t: 'I/O Fund, “AI Capex to Hit $1 Trillion” (Aug 5, 2026): 2027 consensus capex from MarketScreener for Google, Amazon, Microsoft and Meta', u: 'https://io-fund.com/ai-stocks/ai-capex-1-trillion-estimates-too-low' },
  va_capex: { t: 'Financial Times, citing Visible Alpha consensus, via StockAnalysis, “Analysts see five tech giants’ 2027 capital spending at $1.2T” (Dec 2026)', u: 'https://stockanalysis.com/news/big-tech-capex-2027-outspend-sp-500/' },
  deloitte: { t: 'Deloitte, “Closing the technology gap for field workers” (Aug 2023)', u: 'https://www.deloitte.com/us/en/services/consulting/blogs/human-capital/field-worker-technologies-for-productivity.html' },
};
// Number sources in the order a page uses them.
export function sources(ids) {
  const list = ids.map((id, i) => ({ n: i + 1, id, ...SOURCES[id] }));
  const n = (id) => { const s = list.find(x => x.id === id); if (!s) throw new Error('source not listed: ' + id); return s.n; };
  return { list, n };
}
