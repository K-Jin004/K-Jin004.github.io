# CS Backend & AI Agent Portfolio

一个使用 React、Tailwind CSS、Vite 构建的个人网站模板，面向招聘人员和科技爱好者，重点展示后端工程与 AI 应用开发经历。当前版本支持中英文切换，默认语言为英文，并使用 `public/palette-4.webp` 的夜晚室内插画配色作为视觉灵感。

## 页面

- Home：价值主张、求职方向、精选项目
- About：个人介绍、工作方式、技术栈
- Experience：实习、项目、课程经历时间线
- Life：生活、兴趣和个人侧面

## 本地运行

```bash
npm install
npm run dev
```

打开 Vite 输出的本地地址，通常是 `http://localhost:5173/`。

## 自定义内容

主要修改 [src/data/profile.js](/Users/mj/Documents/Personal%20Website/src/data/profile.js)：

- `profile.name`
- `profile.email`
- `profile.github`
- `profile.linkedin`
- `experiences`
- `projects`
- `life`

英文内容在 `siteContent.en`，中文内容在 `siteContent.zh`。语言切换状态会保存在浏览器 `localStorage` 中。

如果需要让“下载简历”可用，把你的 PDF 简历放到 `public/resume.pdf`，并把 `profile.resumeUrl` 改成 `resume.pdf`。

## 部署到 GitHub Pages

1. 在 GitHub 创建一个仓库，例如 `personal-website`。
2. 初始化并推送代码：

```bash
git init
git add .
git commit -m "Create portfolio site"
git branch -M main
git remote add origin https://github.com/<你的用户名>/personal-website.git
git push -u origin main
```

3. 安装依赖后执行：

```bash
npm run deploy
```

4. 在仓库 Settings -> Pages 中确认发布来源为 `gh-pages` 分支。

本项目使用 HashRouter 和 `base: "./"`，适配 GitHub Pages 的子路径部署。
