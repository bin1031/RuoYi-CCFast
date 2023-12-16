#### 说明
1. Ruoyi是一款开源的后台管理admin框架，JFlow是一款经典的纯国产全开源的工作流引擎，该版本是两者的完美结合。
1. JFlow是济南驰骋公司独立研发,拥有流程引擎的核心代码与核心算法. 开源:.net/.netcore版本的ccflow. 与java版本的JFlow. 目前在研发Python版本的JFlow与Go语言的GOFlow.
1. 该版本的后端代码100%开源，前端技术支持:加微信联系商务: 18660153393
1. 其他语言开源版本下载、在线体验请访问: http://ccflow.org/down.Html
1. 技术文档: http://doc.ccbpm.cn
1. JFlow官网： http://ccflow.org 若依官网： http://ruoyi.vip

#### 安装说明.
1. 数据库sql安装：sql/jflow_ruoyi.sql 导入。
1. 程序需要修改 application-druid.yml 中的数据库连接。
1. 点starred记住序号,加群：578285417
1. 安装步骤：https://gitee.com/opencc/JFlow-RuoYi/wikis/pages

#### 相关连接
- JFlow(java): https://gitee.com/opencc/JFlow   CCFlow(.net): https://gitee.com/opencc/JFlow

##### 后台设计
- 流程设计器
- ![输入图片说明](/H5/doc/FlowD.png)
- ![输入图片说明](/H5/doc/FlowD1.png)
- 表单设计器
 ![输入图片说明](/H5/doc/FrmD.png)
##### 前端执行
- 发起

![输入图片说明](/H5/doc/Start.png)
- 待办

![输入图片说明](/H5/doc/Todolist.png)
- 在途

![输入图片说明](/H5/doc/Runing.png)
- 工作处理

![输入图片说明](/H5/doc/MyFlow.png)
- 轨迹查看

![输入图片说明](/H5/doc/%E5%9B%BE%E7%89%87.png)
- 时间轴

![输入图片说明](/H5/doc/Timeline.png)

### 快速运行安装

### 1.安装步骤
1. 下载JFlow，可以使用svn，Git下载。
2. 创建空白的数据库。
3. 设置数据库参数：/jflow-web/src/main/resources/application.properties
    
```
### 导入属性配置
spring.profiles.active=mysql
```
4. 然后设置数据库连接：/jflow-web/src/main/resources/application-mysql.properties文件中的数据库连接。

```
spring.datasource.url=jdbc:mysql://127.0.0.1:3307/testjflowboot?useUnicode=true&characterEncoding=utf-8&useOldAliasMetadataBehavior=true&serverTimezone=Asia/Shanghai&allowMultiQueries=true
spring.datasource.username=test
spring.datasource.password=test
spring.datasource.hikari.connection-test-query=select 'a'
spring.datasource.hikari.minimum-idle=3
spring.datasource.hikari.maximum-pool-size=20
spring.datasource.hikari.idle-timeout=180000
```
5. 启动项目，访问地址：http://localhost:8089/ry-jflow/login 管理员账号：admin  密码：admin123 其他用户密码：123456
6. 更多的帮助下载信息，请参考：https://gitee.com/opencc/JFlow/wikis/Home

### 2.注意事项
1. 第一次运行相对较慢，请等待一会，因为需要下载jar类库，等待时间和本机网络速度有关。
1. 如果你想减少等待时间，jflow已自带repository，你只需解压 bin 文件夹下的 win_bin.part1.rar 文件包即可获得。
1. 如果你本机没有安装maven和jdk，你可以使用jflow自带的，也可以解压 bin 文件夹下的 win_bin.part1.rar 文件包即可获得。
1. 如果你是用SVN检出的项目，bat文件会丢失换行符，还请解压 win_bin.part1.rar 文件覆盖当前文件，即可。 
1. 启动成功后，即可通过浏览器进行访问。
