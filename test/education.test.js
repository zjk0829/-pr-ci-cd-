import assert from "node:assert/strict";
import { test } from "node:test";

import { presentableEducation } from "../src/education.js";

// 已有各档的显示规则。修 bug 时这些必须继续通过（「旧行为不变」）。
test("已有各档的学历按原规则显示", () => {
  const cases = [
    ["高中", "高中"],
    ["高中及以下", "高中"],
    ["高中及以上", "高中及以上"],
    ["中技", "中专"],
    ["高中/中专", "高中/中专"],
    ["专科", "大专"],
    ["本科及以上", "本科及以上"],
    ["本科/硕士", "本科/硕士"],
    ["博士后", "博士"],
    ["学历不限", "不限"],
    ["小学", null],
    [null, null],
  ];
  for (const [stored, shown] of cases) {
    assert.equal(presentableEducation(stored), shown, `原文：${stored}`);
  }
});

test("#27452 初中学历如实显示", () => {
  const cases = [
    ["初中", "初中"],
    ["初中学历", "初中"],
    ["初中及以下", "初中及以下"],
    ["初中及以上", "初中及以上"],
    ["初中或高中", "初中/高中"],
  ];
  for (const [stored, shown] of cases) {
    assert.equal(presentableEducation(stored), shown, `原文：${stored}`);
  }
});
