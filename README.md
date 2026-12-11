# 知识花园

一个用 Astro 和 Markdown 写成的个人知识花园。每个概念和每条探索路径都有独立的 URL，页面会自动生成对话到概念的双向导航。站点可以在本地运行，也可以发布到任意静态托管服务。

## 本地预览

使用 Node.js 24 和 npm，在项目目录运行下面两条命令。

```sh
npm ci
npm run dev
```

## 用 GitHub Pages 发布

1. 在 GitHub 创建一个空仓库，例如 `knowledge-garden`。下列命令从本地项目目录运行，把 `YOUR-USER` 替换成你的 GitHub 用户名。

   ```sh
   git add .
   git commit -m "Start knowledge garden"
   git remote add origin https://github.com/YOUR-USER/knowledge-garden.git
   git push -u origin main
   ```

2. 在仓库的 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 打开 **Actions → Deploy to GitHub Pages → Run workflow**，在 `main` 运行首次部署。之后每次推送到 `main` 都会自动重新构建并发布。

工作流会读取 Pages 的实际网址和路径。普通项目站会使用 `https://YOUR-USER.github.io/knowledge-garden/`，用个人主页仓库或绑定域名时会使用实际配置的地址。

GitHub Pages 的普通发布是公开网页。将想公开的笔记放进这个项目，私人原始聊天和草稿可以留在本地或另外的私有仓库。设置入口见 [GitHub Pages 文档](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

## 用其他静态托管服务发布

用 `npm run build` 生成网站，发布目录选择 `dist/`。可用 `npm run preview` 检查构建结果。部署到域名根目录时，使用默认配置即可。部署到子路径时，在构建环境设置 `GARDEN_BASE`，例如 `/garden/`。可以用 `GARDEN_SITE` 提供站点的域名，例如 `https://example.com`。

## 每次聊天后怎么更新

- 概念的 TL;DR 放在 `src/content/concepts/`。首页根据 `topic` 自动分组，新增一个主题时直接使用新的主题名。聊到已有概念就更新原文件，保持原有链接。用 `related` 写相关概念的文件名（省略 `.md`）和关联理由。
- 需要深读时，在 `src/content/deep-dives/` 增加一个同名 Markdown 文件，写下原理、案例、适用边界和来源。概念页会自动出现 TL;DR 和 Deep Dive 的切换入口。
- 探索路径放在 `src/content/trails/`。用 `concepts` 连接这次聊到的概念，概念页会自动列出提到它的探索路径。探索路径的第一条来源会显示为「原始记录」。
- 用 `order` 调整概念和探索路径的顺序。主题按其第一条概念的顺序出现。需要换域名时，保留 Markdown 文件名和路径结构即可沿用站内路径。

第一批内容取自「作者预测与事后验证」分享对话，页面保留了分享链接和可回查的参考来源。
