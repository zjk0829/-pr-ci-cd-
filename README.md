# PR / CI / CD 练习仓库

复刻公司仓库 issue #27452：「要求初中学历的岗位，页面上不显示学历」。

- `src/education.js`：学历显示规则（故意带着 bug）
- `test/education.test.js`：测试，运行 `node --test`
- `site/`：岗位列表页面，部署到 GitHub Pages
- `.github/workflows/ci.yml`：CI，每次 push 和 PR 跑测试
- `.github/workflows/cd.yml`：CD，合并进 main 后部署网站
