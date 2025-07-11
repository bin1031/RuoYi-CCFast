# RuoYi-CCFast 开发文档

RuoYi-CCFast 是一个基于若依框架的快速开发平台，集成了流程管理、表单设计、权限控制等功能，适用于企业级流程管理系统开发。

## 平台简介

RuoYi-CCFast 是基于 **CCFast 流程引擎** 的扩展开发平台，结合了若依（RuoYi）的权限管理、菜单管理、组织架构等模块，支持快速构建业务流程系统。平台主要功能包括：

- **流程管理**：支持流程定义、流程实例、流程监控等。
- **表单设计**：提供可视化表单设计器，支持动态字段绑定。
- **权限控制**：基于角色和岗位的权限管理，支持菜单、按钮级别的权限分配。
- **数据管理**：支持数据字典、数据视图、数据报表等功能。
- **门户集成**：提供门户首页、工作台、待办事项展示等功能。

## 主要功能模块

### 1. 流程管理模块
- 流程定义：通过流程设计器定义业务流程。
- 流程实例：查看和管理流程实例，支持流程启动、审批、回退等操作。
- 流程监控：实时监控流程运行状态，支持流程挂起、终止等操作。
- 流程日志：记录流程执行过程中的所有操作日志。

### 2. 表单管理模块
- 表单设计：支持拖拽式表单设计，字段类型丰富。
- 表单绑定：将表单与流程节点绑定，实现流程驱动的业务处理。
- 表单权限：支持字段级别的权限控制，不同角色可设置不同字段访问权限。
- 表单模板：支持多表单模板管理，可复用表单结构。

### 3. 权限管理模块
- 用户管理：支持用户增删改查、密码重置、用户状态管理。
- 角色管理：支持角色创建、权限分配、角色继承等。
- 岗位管理：支持岗位定义及岗位权限配置。
- 菜单管理：支持菜单树结构管理，支持菜单权限分配。
- 数据权限：支持基于部门、岗位的数据隔离控制。

### 4. 组织架构模块
- 部门管理：支持部门树结构管理，支持部门负责人设置。
- 员工管理：支持员工信息维护、部门分配、岗位设置。
- 岗位管理：支持岗位定义、权限配置、岗位人员分配。

### 5. 门户与工作台
- 门户首页：集成常用功能入口，支持自定义门户布局。
- 工作台：展示用户的待办事项、已办事项、流程统计等信息。
- 数据看板：支持图表展示业务数据，如柱状图、饼图、折线图等。
- 消息中心：集成系统通知、流程提醒、公告等信息。

### 6. 系统管理模块
- 参数配置：支持系统参数的动态配置。
- 日志管理：记录用户操作日志、系统异常日志。
- 定时任务：支持定时任务配置与执行。
- 文件管理：支持附件上传、下载、预览等操作。

## 技术架构

- **后端技术栈**：
  - Java 8+
  - Spring Boot
  - MyBatis
  - Activiti / Flowable（流程引擎）
  - Redis（缓存）
  - MySQL / Oracle / PostgreSQL（数据库）

- **前端技术栈**：
  - Vue.js / Element UI（前端框架）
  - Axios（HTTP 请求）
  - ECharts（数据可视化）
  - Vue Router（路由管理）
  - Vuex（状态管理）

## 安装与部署

### 1. 环境要求
- JDK 1.8+
- Maven 3.5+
- MySQL 5.7+ 或 Oracle 11g+
- Redis 3.0+
- Node.js（前端构建）

### 2. 后端部署步骤
1. 克隆项目：
   ```bash
   git clone https://gitee.com/xxx/RuoYi_CCFast.git
   ```

2. 修改数据库配置：
   ```yaml
   spring:
     datasource:
       url: jdbc:mysql://localhost:3306/ruoyi_ccfast?useUnicode=true&characterEncoding=utf8&zeroDateTimeBehavior=convertToNull&useSSL=false
       username: root
       password: 123456
   ```

3. 构建并运行项目：
   ```bash
   cd RuoYi_CCFast
   mvn clean install
   java -jar ruoyi-admin.jar
   ```

### 3. 前端部署步骤
1. 安装依赖：
   ```bash
   npm install
   ```

2. 启动开发服务器：
   ```bash
   npm run dev
   ```

3. 构建生产环境包：
   ```bash
   npm run build:prod
   ```

## 使用示例

### 1. 创建流程
1. 登录系统，进入【流程管理】模块。
2. 点击【新建流程】，填写流程名称、流程分类、流程描述等信息。
3. 使用流程设计器拖拽节点，设置审批人、抄送人、条件判断等逻辑。
4. 保存流程并发布，流程即可投入使用。

### 2. 设计表单
1. 进入【表单管理】模块。
2. 点击【新建表单】，选择表单类型（如普通表单、树形表单等）。
3. 使用表单设计器拖拽字段，设置字段属性、校验规则、权限控制。
4. 保存表单并与流程绑定，即可在流程中使用该表单。

### 3. 配置权限
1. 进入【系统管理】->【角色管理】。
2. 创建新角色，分配菜单权限、按钮权限、数据权限。
3. 将角色分配给用户，用户即可拥有对应权限。

## 开发指南

### 1. 自定义流程事件
```java
public class MyFlowEvent extends FlowEventBase {
    public MyFlowEvent() throws Exception {
    }

    @Override
    public void Do() {
        // 自定义流程执行逻辑
    }
}
```

### 2. 自定义表单处理
```java
public class MyFormHandler extends DirectoryPageBase {
    public String StartFlow() throws Exception {
        // 启动流程并绑定表单数据
        return "流程启动成功";
    }
}
```

### 3. 自定义权限控制
```java
public class MyPermissionChecker {
    public boolean CheckRoles(DBRoles rols, String dbRole, String strDepps, String starter) throws Exception {
        // 实现自定义权限判断逻辑
        return true;
    }
}
```

## 贡献指南

欢迎贡献代码或提出建议！请遵循以下步骤：
1. Fork 项目。
2. 创建新分支（feature/xxx 或 bugfix/xxx）。
3. 提交代码并描述清楚修改内容。
4. 提交 Pull Request。

## 相关链接

- [若依官网](https://ruoyi.vip/)
- [CCFast 官方文档](https://ccfast.com/)
- [Vue3 版本地址](https://gitee.com/xxx/RuoYi-Vue3)

## 许可证

本项目采用 **MIT License**，详情请参阅 [LICENSE](LICENSE) 文件。

---

如有任何问题或建议，请提交 Issue 或联系项目维护者。