## 开发

```bash
# 克隆项目
git clone https://gitee.com/y_project/RuoYi-Vue

# 进入项目目录
cd ruoyi-ui
# 本项目使用pnpm，已处理Node18 SSL问题
npm install pnpm -g --save

pnpm install 

pnpm dev

# 重要，需要启动jflow-vue-core包
# 打开新的terminal，执行
pnpm lib-dev
```

浏览器访问 http://localhost:80

## 发布

```bash
# 构建测试环境
npm run build:stage

# 构建生产环境
pnpm build
```