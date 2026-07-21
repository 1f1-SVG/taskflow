# TaskFlow

一个使用 React、TypeScript 和 Vite 构建的轻量任务管理器。它适合作为前端入门项目，涵盖组件、状态管理、事件处理、浏览器存储和响应式布局等基础知识。

## 功能

- 添加、编辑和删除任务
- 标记任务完成或恢复为待完成
- 按全部、待完成和已完成筛选
- 清除全部已完成任务
- 使用 `localStorage` 保存数据
- 支持桌面和移动设备
- 提供键盘焦点和辅助功能标签

## 技术栈

- React 19
- TypeScript 6
- Vite 8
- CSS
- Git 与 GitHub

## 本地运行

需要提前安装 Node.js 22.12 或更高版本。

```bash
npm install
npm run dev
```

打开终端中显示的本地地址，通常是 <http://localhost:5173>。

## 可用命令

```bash
npm run dev      # 启动开发服务器
npm run build    # 生成生产版本
npm run lint     # 检查代码质量
npm run preview  # 预览生产版本
```

## 项目结构

```text
taskflow/
├─ public/          # 不需要编译的静态资源
├─ src/
│  ├─ App.tsx       # 页面结构与任务逻辑
│  ├─ App.css       # 页面样式
│  ├─ index.css     # 全局样式
│  └─ main.tsx      # React 入口
├─ index.html       # HTML 入口
├─ package.json     # 依赖与 npm 命令
└─ vite.config.ts   # Vite 配置
```

## 数据说明

任务保存在当前浏览器的 `localStorage` 中，不会上传服务器或同步到其他设备。清除浏览器网站数据会删除已保存的任务。

## 学习目标

这个项目演示了：

1. 使用 `useState` 管理页面状态。
2. 使用表单事件添加和编辑数据。
3. 使用 `map`、`filter` 进行不可变数组更新。
4. 使用 `useMemo` 计算筛选结果。
5. 使用 `useEffect` 将状态同步到浏览器存储。
6. 使用 Git 提交记录项目的开发过程。

## License

本项目仅用于学习和演示。
