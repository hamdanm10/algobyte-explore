// Silsilah provinsi (dipakai L002; kode sama dengan prov38.ts): untuk tiap kode provinsi sekarang, "induk" yang menaunginya pada tahun tertentu.
// Cek silang: jumlah induk unik harus 8 (1945), 27 (1976, termasuk Timor Timur), 38 (2022).
type Step = [year: number, group: string];

const sum = (...s: Step[]): Step[] => [[1945, "SUM"], ...s];
const sulut: Step[] = [[1945, "SUL"], [1960, "71"]];
const sulsel: Step[] = [[1945, "SUL"], [1960, "73"]];
const papua: Step[] = [[1945, "81"], [1969, "91"]];

export const LINEAGE: Record<string, Step[]> = {
  "11": sum([1948, "12"], [1956, "11"]),
  "12": sum([1948, "12"]),
  "13": sum([1948, "STG"], [1957, "13"]),
  "14": sum([1948, "STG"], [1957, "14"]),
  "15": sum([1948, "STG"], [1957, "15"]),
  "21": sum([1948, "STG"], [1957, "14"], [2002, "21"]),
  "16": sum([1948, "16"]),
  "17": sum([1948, "16"], [1967, "17"]),
  "18": sum([1948, "16"], [1964, "18"]),
  "19": sum([1948, "16"], [2000, "19"]),
  "31": [[1945, "32"], [1961, "31"]],
  "32": [[1945, "32"]],
  "36": [[1945, "32"], [2000, "36"]],
  "33": [[1945, "33"]],
  "34": [[1945, "33"], [1950, "34"]],
  "35": [[1945, "35"]],
  "51": [[1945, "SK"], [1958, "51"]],
  "52": [[1945, "SK"], [1958, "52"]],
  "53": [[1945, "SK"], [1958, "53"]],
  "61": [[1945, "BOR"], [1956, "61"]],
  "63": [[1945, "BOR"], [1956, "63"]],
  "64": [[1945, "BOR"], [1956, "64"]],
  "62": [[1945, "BOR"], [1956, "63"], [1957, "62"]],
  "65": [[1945, "BOR"], [1956, "64"], [2012, "65"]],
  "71": sulut,
  "72": [...sulut, [1964, "72"]],
  "75": [...sulut, [2000, "75"]],
  "73": sulsel,
  "74": [...sulsel, [1964, "74"]],
  "76": [...sulsel, [2004, "76"]],
  "81": [[1945, "81"]],
  "82": [[1945, "81"], [1999, "82"]],
  "91": papua,
  "92": [...papua, [1999, "92"]],
  "96": [...papua, [1999, "92"], [2022, "96"]],
  "93": [...papua, [2022, "93"]],
  "94": [...papua, [2022, "94"]],
  "95": [...papua, [2022, "95"]],
};

export const groupAt = (code: string, year: number): string => {
  let g = LINEAGE[code][0][1];
  for (const [y, next] of LINEAGE[code]) if (y <= year) g = next;
  return g;
};

// Timor Timur = provinsi 1976-1998 (tidak ada di data 38 provinsi, digambar dari peta negara)
export const hasTimTim = (year: number) => year >= 1976 && year < 1998.5; // 1998.9 = sesudah Timor Timur berpisah, sebelum pemekaran 1999
export const countAt = (year: number) => new Set(Object.keys(LINEAGE).map((c) => groupAt(c, year))).size + (hasTimTim(year) ? 1 : 0);
