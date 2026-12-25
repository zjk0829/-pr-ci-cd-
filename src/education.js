// 学历显示规则：把数据库里存的学历原文，换算成页面上显示的标签。
// 简化自公司仓库 packages/contracts/src/education-requirement.ts 的 presentableEducation。
//
// issue #27452：档位表补上「初中」，学历写「初中」的岗位不再显示为空。

const displayLevels = [
  ["初中", /初中/u],
  ["高中", /高中/u],
  ["中专", /中专|中技/u],
  ["大专", /大专|专科/u],
  ["本科", /本科|学士/u],
  ["硕士", /硕士|研究生/u],
  ["博士", /博士/u],
];

const unlimitedEducationPattern = /^(?:学历)?(?:不限|无要求|无限制|不作要求)(?:学历)?$|^无学历要求$/u;

/**
 * @param {string | null | undefined} value 数据库里的学历原文
 * @returns {string | null} 页面上显示的学历标签；null 表示「不显示」
 */
export function presentableEducation(value) {
  const text = value?.normalize("NFKC").trim().replace(/博士(?:研究生|后)/gu, "博士");
  if (!text) return null;
  const matched = displayLevels.filter(([, pattern]) => pattern.test(text)).map(([label]) => label);
  if (matched.length === 0) return unlimitedEducationPattern.test(text) ? "不限" : null;
  if (matched.length === 1 && /(?:及|或)?以上/u.test(text)) return `${matched[0]}及以上`;
  if (matched.length === 1 && /初中(?:学历|文化)?(?:及|或)?以下/u.test(text)) return "初中及以下";
  return matched.join("/");
}
