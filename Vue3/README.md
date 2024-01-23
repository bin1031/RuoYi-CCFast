## 环境准备
### 前端 
1. Node version >= 16
2. pnpm version >= 8

### 后端 
1. JDK version >= 1.8

### 数据库
1. MySQL version >= 5.7
2. Redis version >= 4


## 如何使用？
1. 新建数据库名ruoyijflowvue3rel，字符集utf8mb4，排序规则utf8mb4_general_ci，导入sql/MySQ_RuoYi-JFlow.sql
2. 修改application-druid.yml 账号 密码
3. Debug启动ruoyi-admin项目
4. 启动一个控制台，进入ruoyi-ui目录，执行pnpm install，执行pnpm dev
5. 再启动一个控制台，进入ruoyi-ui目录，执行pnpm lib-dev

## 前端发布步骤
```
 1. 修改ruoyi-ui/ jflow-vue-core / _app.config.js 中 VITE_GLOB_API_URL 为后端地址
 2. 将jflow-vue-core 使用nginx部署，例如部署到http://xxx.xxx.xxx.xxx:8001
 3. 修改ruoyi-ui/ .env.prodution 中 VUE_APP_BASE_API 为后端地址
 4. 修改ruoyi-ui/ .env.prodution 中 VUE_APP_JFLOW_CORE_ADDR 为步骤2部署地址
 5. pnpm build 打包 ruoyi-ui 项目，发布
```