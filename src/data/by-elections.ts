// By-elections held since the May 2026 general election. Every figure is from
// the Election Commission of India's result pages (linked in `source`).
// Seat totals elsewhere in the app stay those of the general election.

export type ByElection = {
  acNo: number;
  polledOn: string;
  countedOn: string;
  source: string;
  totalVotes: number;
  candidates: { name: string; party: string; votes: number }[];
};

const ECI = "https://results.eci.gov.in/ResultAcByeOct2026";

export const BY_ELECTIONS: ByElection[] = [
  {
    acNo: 35,
    polledOn: "2026-10-06",
    countedOn: "2026-10-09",
    source: `${ECI}/ConstituencywiseS2235.htm`,
    totalVotes: 185292,
    candidates: [
      { name: "K. MARAGATHAM KUMARAVEL", party: "TVK", votes: 74048 },
      { name: "I. PARANTHAMEN", party: "DMK", votes: 54008 },
      { name: "S. KANITHASAMPATH", party: "AIADMK", votes: 47450 },
      { name: "G. JANAKIRAMAN", party: "NTK", votes: 2709 },
      { name: "SUGANTHI. P", party: "CPI(M)", votes: 1986 },
      { name: "KRISHNAKANTH. E", party: "IND", votes: 1004 },
      { name: "P.N.R. BASKARAN", party: "IND", votes: 497 },
      { name: "NAVINDAR. V", party: "IND", votes: 410 },
      { name: "RAJAMANI", party: "IND", votes: 353 },
      { name: "KAYALVIZHI", party: "IND", votes: 349 },
      { name: "EZHIL. E", party: "IND", votes: 267 },
      { name: "M. MANOKAR", party: "IND", votes: 238 },
      { name: "K. ELAIYARASU", party: "IND", votes: 216 },
      { name: "RANJITHAM. M", party: "IND", votes: 154 },
      { name: "N. SATHIS KUMAR", party: "IND", votes: 143 },
      { name: "K. BHUVANESWARI", party: "AIADMSK", votes: 112 },
      { name: "DR. G. MOORTHY", party: "IND", votes: 112 },
      { name: "LOGESH. K", party: "IND", votes: 91 },
      { name: "S. MURUGAN", party: "IND", votes: 86 },
      { name: "M. KADIRVEL", party: "IND", votes: 83 },
      { name: "S. ARUMUGAM", party: "IND", votes: 70 },
      { name: "M. JEGAN", party: "IND", votes: 67 },
      { name: "G. RAJASEKAR", party: "DMSK", votes: 52 },
      { name: "J. RAVIKUMAR", party: "RPI(S)", votes: 42 },
      { name: "V. MUTHUSELVAM", party: "ACDP", votes: 39 },
      { name: "M.G. RAMU", party: "JJ", votes: 28 },
      { name: "K. ARUMUGAM", party: "IND", votes: 26 },
      { name: "NOTA", party: "NOTA", votes: 652 },
    ],
  },
  {
    acNo: 101,
    polledOn: "2026-10-06",
    countedOn: "2026-10-09",
    source: `${ECI}/ConstituencywiseS22101.htm`,
    totalVotes: 180532,
    candidates: [
      { name: "SATHYABAMA. P", party: "TVK", votes: 66841 },
      { name: "SUGANYA. S", party: "DMK", votes: 57370 },
      { name: "BANUMATHI. K", party: "AIADMK", votes: 45280 },
      { name: "KARTHIKA. M", party: "NTK", votes: 5268 },
      { name: "LAKSHMANAN. P", party: "CPI", votes: 1157 },
      { name: "RAJARATHINAM. S", party: "IND", votes: 655 },
      { name: "MARIMUTHU. N", party: "IND", votes: 473 },
      { name: "MUTHUSAMY. P", party: "IND", votes: 437 },
      { name: "BANUPRIYA. S", party: "IND", votes: 325 },
      { name: "SATHISHKUMAR. M", party: "IND", votes: 273 },
      { name: "PERUMAL. R", party: "IND", votes: 253 },
      { name: "BANUMATHI. C", party: "IND", votes: 250 },
      { name: "MAHENDRAN. S", party: "IND", votes: 224 },
      { name: "NALLASAMY. P", party: "IND", votes: 195 },
      { name: "ARULRAJU. G", party: "AIADMSK", votes: 154 },
      { name: "DHANALAKSHMI. S", party: "IND", votes: 133 },
      { name: "JOTHEESHWARI. D", party: "IND", votes: 124 },
      { name: "RAJESHWARI. V", party: "IND", votes: 117 },
      { name: "SATHYABAMA. M", party: "IND", votes: 102 },
      { name: "ARUMUGAM. R", party: "GPI", votes: 91 },
      { name: "SASIPRIYA. S", party: "IND", votes: 77 },
      { name: "MAHESHWARAN. S", party: "ACDP", votes: 56 },
      { name: "NOTA", party: "NOTA", votes: 677 },
    ],
  },
];

export const BY_ELECTION_BY_AC: Record<number, ByElection> = Object.fromEntries(
  BY_ELECTIONS.map((b) => [b.acNo, b]),
);
