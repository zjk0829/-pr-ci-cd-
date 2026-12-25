import { presentableEducation } from "./education.js";

// 示例岗位：degree 是「数据库里存的学历原文」。
const jobs = [
  { title: "厨房主管", company: "希尔顿", degree: "初中" },
  { title: "仓库理货员", company: "某物流公司", degree: "初中及以上" },
  { title: "保洁员", company: "某物业公司", degree: "初中及以下" },
  { title: "门店店员", company: "某连锁超市", degree: "初中或高中" },
  { title: "销售代表-义乌市区", company: "达能(中国)食品饮料有限公司", degree: "高中及以上" },
  { title: "健康财富规划师", company: "某保险公司", degree: "大专" },
  { title: "软件工程师", company: "某科技公司", degree: "本科及以上" },
];

const list = document.querySelector("#jobs");
for (const job of jobs) {
  const shown = presentableEducation(job.degree);
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="title"></div>
    <div class="company"></div>
    <span class="chip ${shown ? "" : "missing"}"></span><span class="raw"></span>`;
  card.querySelector(".title").textContent = job.title;
  card.querySelector(".company").textContent = job.company;
  card.querySelector(".chip").textContent = shown ?? "需核对学历";
  card.querySelector(".raw").textContent = `（数据库原文：${job.degree}）`;
  list.append(card);
}

fetch("./version.txt")
  .then((response) => (response.ok ? response.text() : "本地预览"))
  .then((text) => (document.querySelector("#version").textContent = text.trim()))
  .catch(() => {});
