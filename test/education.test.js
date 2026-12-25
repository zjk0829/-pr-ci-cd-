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

// TODO（你的任务）：在这里加一个 #27452 的测试，
// 写出「初中」「初中及以下」「初中及以上」「初中或高中」各自应该显示成什么。
