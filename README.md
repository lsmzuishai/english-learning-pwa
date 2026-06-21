# 英语学习计划（精确执行版）PWA

基于钟道隆逆向法的每日英语学习跟踪与计划指南小程序。

## 功能

- 📋 **学习计划全文**：覆盖 5 个阶段（0-4 阶段）的完整学习路线
- ✅ **每日打卡**：听写、跟读、差错分析、背诵、Anki、泛听、阅读、写作
- 📝 **差错本**：记录 A/B/C 三类错误，分析原因与改进措施
- 📊 **每周复盘**：数据统计、进步/困难、下周重点
- 📈 **进度看板**：连续打卡天数、学习时长、听写正确率、里程碑
- 🔧 **工具资源**：核心工具链接、AI 使用红线、学习契约
- 📱 **PWA 支持**：可添加到手机主屏幕，离线可用

## 技术栈

- Vite + React 19 + TypeScript
- Tailwind CSS 4
- React Router DOM (HashRouter)
- localStorage 本地持久化

## 本地开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

## 部署

项目已配置 GitHub Actions，push 到 `main` 分支后自动部署到 GitHub Pages。

访问地址：`https://<username>.github.io/english-learning-pwa/`
