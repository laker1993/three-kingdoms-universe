# 三国人物关系宇宙 · Three Kingdoms Universe

基于 **WebGL（Three.js）+ 3D 边捆绑（Edge Bundling）+ 2D Canvas 屏幕空间 LOD** 构建的交互式三维三国人物关系星河图谱。

## 核心特性

- **三维人物与关系图谱**：涵盖 **724 位**三国历史人物（曹魏、蜀汉、东吴、司马西晋、袁绍、董卓、吕布、刘表、刘璋、黄巾、马腾、汉室等）与 **9,779 条** 6 类关系边（同僚旧部、宗族/姻亲、双重羁绊、宿敌交锋、同乡/故交、君臣/师承）。
- **离线三维布局与 3D 边捆绑**：使用加权标签传播社区聚类、三维力导向布局与星团走廊 + 局部 FDEB + Catmull-Rom 曲线采样消除万级连线“毛线球”遮挡，结合 `AdditiveBlending` 呈现发光纤维束质感。
- **WebGL + 2D Canvas 混合渲染**：WebGL 负责万级发光星点与曲线，叠合 2D Canvas 按名气与功勋排序动态预算（`全部名字` / `相关名字` / `名字大小`）绘制高清汉字胶囊与印章徽标。
- **时间切片与叙事交互**：支持中英文/拼音模糊搜索、星团/阵营/定位三态实时换色、点击人物仕途履历（如关羽 `200–200` 短暂归曹）隔离同期人物，以及「跨阵营对决」与「经典名场面」平滑飞镜。

## 快速开始

```bash
# 安装依赖
npm install

# （可选）重新离线计算 3D 布局与边捆绑数据 -> public/data/universe.json
npm run build:data

# 启动本地开发服务器
npm run dev

# 生产构建
npm run build
```

## 技术栈

- **构建工具**：Vite
- **3D 图形渲染**：Three.js（`Points` / `LineSegments` 自定义 GLSL Shader、`OrbitControls`）
- **标签与 HUD 层**：2D Canvas 屏幕投影预算 + Glassmorphism CSS UI
- **离线图计算**：Node.js（社区发现、3D 力导向布局、FDEB 边捆绑与 Catmull-Rom 采样）
