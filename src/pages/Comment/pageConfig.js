import { SITES } from "@/component/Common/commonData";


export const PAGE_SITES = {
  comprehensive: Object.values(SITES),
  technology: [
    SITES.itZhiJia,
    SITES.dcDi,
    SITES.xfz,
    SITES.ssPai,
    SITES["36kr"],
  ],
  entertainment: [
    SITES.xlWeiBo,
    SITES.bdTieBa,
    SITES.dy,
  ],
}