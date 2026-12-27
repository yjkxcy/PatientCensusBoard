export type PersonData = {
  xm: string; nl: string; xbmc: string; sjhm: string; ryrq: string; hljbmc: string
  cwh?: string; zyts?: number; zyh?: string; jbmc?: string; zzysmc?: string
  ywwt?: string; yxwc?: string; ysjj1?: string; ysjj2?: string
}
export type BedData = { ch: string; person?: PersonData }

export type BedSlot = {
  id: string;
  exists: boolean; 
  is_admitted: boolean; 
  is_medical: boolean; 
  data?: BedData
}

export type FloorData = Record<string, BedSlot>

// 关键：把 JSON 赋给带 string 索引签名的类型，而不是直接索引 floor2data
// const raw = shallowRef<FloorTable>(floor2data)