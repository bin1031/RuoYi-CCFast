import"./wf-app-BffwM3uj.js";import{EM as e,Fk as t,Ik as n,Sj as r,Zo as i,_A as a,aM as o,bA as s,lE as c,nR as l,xj as u}from"./mobile-app-B7PGQM-Z.js";import"./ModuleLang-B8ODXMuC.js";import"./MenuLang-baWoM5kk.js";import"./MySystemLang-BnKOmp8q.js";import{t as d}from"./MySystem-D3U12KYr.js";var f=class extends r{constructor(){super(`GPN_System`),this.PageTitle=`新建应用`}Init(){let e=this.RequestVal(`From`);(e==``||e==null)&&(e=`ccflow`),this.AddGroup(`Hand`,`创建应用`,`icon-magic-wand`),this.TextBox1_Name(`NewSystem`,`创建应用`,this.NewSystem,`应用名称`,`人力资源`,`请输入中文的应用名称.`),this.TextBox1_Name(`NewPortal`,`新建门户`,this.NewSystem,`门户名称`,`财务专员门户`,`请输入中文的门户名称.`),this.AddGroup(`AI`,`AI创建应用`,`icon-magic-wand`),this.TextArea(`AISystem`,`AI创建应用`,this.AINewSystem,`输入提示词`,this.AlertWordNewSystem,`请输入提示词，详情参考帮助.`),this.AddIcon(`icon-like`,`AISystem`),this.Table(`AISystem.Menus`,`确认菜单内容`,this.AISystem_Menus_Help,!0,this.GenerMenus),this.AddGroup(`AICrete`,`AI创建提示词(训练中)`),this.TextArea(`Doctor`,`病种管理`,this.AINewSystem,`输入提示词`,this.AlertWord_doctor,`请输入提示词，详情参考帮助.`),this.Table(`Doctor.Menus`,`确认菜单内容`,this.Doctor_Menus_Help,!0,this.GenerMenus),this.TextArea(`Demo1`,`Demo:车辆管理`,this.AINewSystem,`输入提示词`,this.AlertWordNewSystem,`请输入提示词，详情参考帮助.`),this.Table(`Demo1.Menus`,`确认菜单内容`,this.Demo1_Menus_Help,!0,this.GenerMenus),this.TextArea(`Demo2`,`Demo:HR应用`,this.AINewSystem,`输入提示词`,this.AlertWord_HRSystem,`请输入提示词，详情参考帮助.`),this.Table(`Demo2.Menus`,`确认菜单内容`,this.Demo2_Menus_Help,!0,this.GenerMenus),this.TextArea(`Demo3`,`Demo:CRM应用`,this.AINewSystem,`输入提示词`,this.AlertWord_CRMSystem,`请输入提示词，详情参考帮助.`),this.Table(`Demo3.Menus`,`确认菜单内容`,this.Demo3_Menus_Help,!0,this.GenerMenus),this.AddIcon(`icon-list`,`NewSystem`),this.AddGroup(`Imp`,`导入应用(开发中)`),this.TextBox1_Name(`Imp1`,`导入本机文件`,this.Imp1_Help,`应用名称`,`人力资源`,`请输入中文的应用名称.`),this.TextBox1_Name(`Imp2`,`导入已存在应用`,this.Imp2_Help,`应用名称`,`人力资源`,`请输入中文的应用名称.`)}async GenerMenus(){let e=new n(`BP.WF.HttpHandler.WF_Admin_AI`),t=this.RequestVal(`tb1`,`AISystem`);(t==null||t==null||t==``)&&(t=this.RequestVal(`tb1`,`Doctor`)),(t==null||t==null||t==``)&&(t=this.RequestVal(`tb1`,`Simple`)),(t==null||t==null||t==``)&&(t=this.RequestVal(`tb1`,`Demo1`)),(t==null||t==null||t==``)&&(t=this.RequestVal(`tb1`,`Demo2`)),(t==null||t==null||t==``)&&(t=this.RequestVal(`tb1`,`Demo3`)),e.AddPara(`Words`,t);let r=await e.DoMethodReturnString(`App_Menus`);return r.includes(`err@`)==1?JSON.stringify([]):JSON.stringify(r)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(r,f,p,m,h){if(r===`Imp1`||r===`Imp2`)return new u(o.Message,`功能在开发中。`);if(r==`NewSystem`||r==`NewPortal`||r==`NewSSOSystem`||r==`NewAlone`){let n=0;r==`NewPortal`&&(n=1),r==`NewSSOSystem`&&(n=2),r==`NewAlone`&&(n=3);let f=new d;if(f.SystemType=n,f.Name=p,f.Icon=`icon-user`,f.No=s.GenerGUID(),f.CreateNo=t.No,f.CreateName=t.Name,await f.Insert(),n==0)for(let e=0;e<2;e++){let t=new i;t.No=s.GenerGUID(),t.Name=`模块`+e,t.Icon=`icon-fire`,t.SystemNo=f.No,await t.Insert()}n==0&&f.SetPara(`EnName`,`TS.GPM.MySystem`),n==1&&(f.SetPara(`EnName`,`TS.GPM.SystemPortal`),f.Icon=`icon-chart`),n==2&&f.SetPara(`EnName`,`TS.GPM.SystemSkip`),n==3&&f.SetPara(`EnName`,`TS.GPM.SystemAlone`);let m=e(),h=c();await f.Update(),await m.buildCCFastRoutes(),await h.refreshMenu(),l.info(`创建成功.`);let g=a.UrlEn(`TS.GPM.MySystem`,f.No);return new u(o.CloseAndReload,g)}if(r==`AISystem.Menus`||r.includes(`.Menus`)){let e=p,t=new n(`BP.WF.HttpHandler.WF_Admin_AI`);t.AddPara(`Nodes`,e);let r=await t.DoMethodReturnString(`App_MenuSave`),i=a.UrlEn(`TS.GPM.MySystem`,r);return new u(o.CloseAndReload,i)}}AlertWord_doctor=`我是一个医院,我想创建一个关于 肺癌 病种精细化管理的应用。
   菜单包括但不限于，病人基础资料管理、病例管理等。
   菜单要求如下：
   1. 我们把管理的主体，称为管理对象，比如：病人就是管理主体就是对象。
   2. 请把信息的查询与维护合并一个菜单，如果是管理对象称为什么什么台账，如果是单据称为什么什么单。
   3. 我们把统计分析的菜单称为报表。
 `;AlertWordNewSystem=`我是一个服务类型的公司，公司里有50多辆小汽车，我要做一个车辆管理应用、
  以下是模块菜单要求：
  1.基础信息模块：车辆台账、车辆报表.
    1.1 车辆台账字段包括但不限于:车牌号、里程、颜色、负责人、车辆类型、车架号.
    1.2 车辆报表包括但不限于：车辆类型，数量的饼状图，车辆类型，里程的饼状图.
  2.加油管理模块：加油记录、加油报表。
    2.1 加油记录台账，包括但不限于:汽车编号、汽车名称、车辆类型、加油人、加油日期、加油量、金额.
    2.2 加油报表包括但不限于：车辆类型，加油金额、加油量柱状图.
  3.维修管理模块：维修记录，维修店管理，维修费用报表, 维修申请流程.
    3.1 维修记录台账，包括但不限于:维修人，维修地点、维修金额、维修原因.
    3.2 维修报表包括但不限于：车辆类型，维修金额柱状图. Flow
    3.3 维修申请流程包括如下步骤：填写维修申请单、部门审批、总经理审批、反馈给申请人。
`;AlertWord_HRSystem=`我是一个服务类型的公司，公司里有50名员工，我要做一个人力管理应用，涵盖员工管理全流程，从招聘、入职、培训、薪资、考勤到绩效评估
以下是模块菜单要求：
1. 员工信息
1.1 新增员工
1.2 员工列表
1.3 员工信息查询
1.4 组织架构管理
1.4.1 部门管理
1.4.2 岗位管理
1.5 员工离职

2. 招聘
2.1 招聘需求管理
2.2 应聘者管理
2.3 面试安排
2.4 录用管理
2.5 招聘渠道管理

3. 培训与发展
3.1 培训计划
3.2 培训活动管理
3.3 培训资源管理
3.4 员工培训记录
3.5 培训效果评估

4. 薪资与福利
4.1 薪资结构管理
4.2 工资单发放
4.3 福利项目管理
4.4 税务管理
4.5 退休金管理

5. 考勤
5.1 考勤记录
5.2 请假管理
5.3 出差管理
5.4 加班管理
5.5 考勤报表

6. 绩效
6.1 绩效目标设定
6.2 绩效评估
6.3 绩效反馈
6.4 绩效奖金管理
6.5 绩效报表

7. 报表
7.1 员工信息报表
7.2 招聘报表
7.3 培训报表
7.4 薪资报表
7.5 考勤报表
7.6 绩效报表
`;AlertWord_CRMSystem=`我是一个服务类型的公司，公司有上千家客户。我要做一个CRM管理应用，帮助我们提升客户满意度，优化业务流程，增加销售机会和成单率，管理销售全流程
以下是模块菜单要求：
1. 客户管理
1.1 新增客户
1.2 客户列表
1.3 客户信息查询
1.4 客户分类管理
1.5 客户联系人管理

2. 销售管理
2.1 销售机会管理
2.2 销售漏斗分析
2.3 报价单管理
2.4 销售订单管理
2.5 合同管理

3. 市场营销
3.1 市场活动管理
3.2 营销计划
3.3 客户细分
3.4 邮件营销
3.5 问卷调查

4. 客户服务
4.1 服务请求管理
4.2 客户反馈管理
4.3 票务应用
4.4 知识库管理
4.5 客户满意度调查

5. 报表与分析
5.1 客户报表
5.2 销售报表
5.3 市场营销报表
5.4 客户服务报表
5.5 综合分析报表
`;NewSystem=`
  #### 帮助
   - 输入应用名称，比如:人力资源,CRM,OA,财务管理,业务流程等.
   - 一个应用下有n个模块,一个模块下有n个菜单,菜单就是功能应用.
   - 应用、模块、菜单三个级别，每个级别上都可以使用权限控制，默认权限是开放的.
  #### 详细说明
   - 菜单是组织应用的基本元素。
   - CCFast 组织菜单形式分为应用、模块、菜单三级模式。
   - 不同类型的菜单解决不同应用场景。
   - CCFast 允许增加自己的自定义菜单，这样的话完全可以把ccfast作为一个权限管理应用.
   - 权限管理是从应用、模块、菜单三级的自上而下的管理模式。
   - CCFast 的应用设计，都是面对的菜单模式的应用设计。
   #### 视频教程.
   https://www.bilibili.com/video/BV12P4y1p74h/
`;AINewSystem=`
#### 帮助
 - 输入应用名称，比如:人力资源,CRM,OA,财务管理,业务流程等.
 - 一个应用下有n个模块,一个模块下有n个菜单,菜单就是功能应用.
 - 应用、模块、菜单三个级别，每个级别上都可以使用权限控制，默认权限是开放的.
#### 详细说明
 - 菜单是组织应用的基本元素。
 - CCFast 组织菜单形式分为应用、模块、菜单三级模式。
 - 不同类型的菜单解决不同应用场景。
 - CCFast 允许增加自己的自定义菜单，这样的话完全可以把ccfast作为一个权限管理应用.
 - 权限管理是从应用、模块、菜单三级的自上而下的管理模式。
 - CCFast 的应用设计，都是面对的菜单模式的应用设计。
 #### 视频教程.
 https://www.bilibili.com/video/BV12P4y1p74h/
`;AISystem_Menus_Help=`
#### 确认菜单内容
- **功能说明**: 确认AI生成的菜单列表，可以选择要创建的菜单项
- **操作步骤**:
  1. AI会根据提示词生成菜单列表
  2. 从列表中选择要创建的菜单项
  3. 可以多选菜单项
  4. 系统会根据选择的菜单创建应用结构
- **注意事项**: 
  - 菜单列表由AI自动生成
  - 可以根据需要调整菜单项
  - 选择后系统会自动创建应用、模块和菜单
`;Doctor_Menus_Help=`
#### 确认菜单内容（病种管理）
- **功能说明**: 确认AI生成的病种管理应用菜单列表
- **操作说明**: 
  - AI会根据病种管理的提示词生成菜单列表
  - 从列表中选择要创建的菜单项
  - 系统会自动创建病种管理应用
- **注意事项**: 
  - 菜单列表由AI自动生成
  - 适用于医疗行业的病种管理场景
`;Demo1_Menus_Help=`
#### 确认菜单内容（Demo:车辆管理）
- **功能说明**: 确认AI生成的车辆管理应用菜单列表
- **操作说明**: 
  - AI会根据车辆管理的提示词生成菜单列表
  - 从列表中选择要创建的菜单项
  - 系统会自动创建车辆管理应用
- **注意事项**: 
  - 这是一个演示示例
  - 适用于车辆管理场景
`;Demo2_Menus_Help=`
#### 确认菜单内容（Demo:HR应用）
- **功能说明**: 确认AI生成的HR应用菜单列表
- **操作说明**: 
  - AI会根据HR应用的提示词生成菜单列表
  - 从列表中选择要创建的菜单项
  - 系统会自动创建HR应用
- **注意事项**: 
  - 这是一个演示示例
  - 适用于人力资源管理场景
`;Demo3_Menus_Help=`
#### 确认菜单内容（Demo:CRM应用）
- **功能说明**: 确认AI生成的CRM应用菜单列表
- **操作说明**: 
  - AI会根据CRM应用的提示词生成菜单列表
  - 从列表中选择要创建的菜单项
  - 系统会自动创建CRM应用
- **注意事项**: 
  - 这是一个演示示例
  - 适用于客户关系管理场景
`;Imp1_Help=`
#### 导入本机文件（开发中）
- **功能说明**: 从本机文件导入应用配置
- **状态**: 功能开发中
- **预期功能**: 
  - 支持导入应用配置文件
  - 可以恢复应用配置
- **注意事项**: 
  - 功能尚未完全实现
  - 敬请期待
`;Imp2_Help=`
#### 导入已存在应用（开发中）
- **功能说明**: 从系统中已存在的应用导入配置
- **状态**: 功能开发中
- **预期功能**: 
  - 支持从其他应用导入配置
  - 可以复用应用结构
- **注意事项**: 
  - 功能尚未完全实现
  - 敬请期待
`};export{f as GPN_System};