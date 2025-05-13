import { SITES } from "@/component/Common/commonData";


export const PAGE_SITES = {
  comprehensive: Object.values(SITES),
  technology: [
    SITES.ssPai,
    SITES.itZhiJia,
    SITES.dcDi,
    SITES.xfz,
    SITES["36kr"],
  ],
  entertainment: [
    SITES.dy,
    SITES.xlWeiBo,
    SITES.bdTieBa,
  ],
}