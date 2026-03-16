import{BT as e,EA as t,VT as n,Wv as r,_A as i,aM as a,nR as o,xj as s}from"./mobile-app-B7PGQM-Z.js";import{FullBodySFTable as c}from"./FullBodySFTable-Cfsdm-gc.js";import{FullBodySelf as l}from"./FullBodySelf-0nqDqyEo.js";var u=class extends r{constructor(){super(`GPE_FullDataBody`),this.PageTitle=`填充主表`}async Init(){this.entity=new e,this.KeyOfEn=n.Tag5,this.Btns=[{pageNo:`SFTable`,list:[`字段对应`,`查询维护`]}],this.AddGroup(`A`,`填充主表`),this.Blank(`None`,`不填充`,this.Desc0),this.AddEntity(`Self`,`自定义设置`,new l,this.Desc1),this.AddEntity(`SFTable`,`绑定查询`,new c,this.Desc1)}async BtnClick(e,n,r){if(r===`设置参数`||r==`字段对应`){await this.entity?.Retrieve();let e=this.entity?.Tag6;if(!e){o.error(`当前字段不存在，请先保存再执行关联`);return}let n=new t(e);await n.Retrieve();let r=this.entity?.MyPK;await n.AddSln(r,this.entity?.FK_MapData);let c=i.UrlDtlBatch(`TS.FrmUI.SFColumnSln`,`&RefPKVal=`+r+`&FrmID=`+this.entity?.FK_MapData);return new s(a.OpenUrlByDrawer75,c)}if(r===`查询属性`||r===`查询维护`){await new t(this.entity?.Tag6).Retrieve();let e=i.UrlEn(`TS.FrmUI.SFSearch`,this.entity?.Tag6);return new s(a.OpenUrlByDrawer75,e)}}AfterSave(e,t){}Desc0=`
  #### 不填充主表
  - 对控件没有填充要求，字段值变化后，其他字段不会自动填充。
  - 适用于不需要自动填充的场景。
  #### 填充主表说明
  - **定义**：当选项发生变化后，同表单的其他控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - **应用场景**：比如下拉框的人员变化后，其他的字段就跟着变化。
  - **示例**：如下图，当人员选择变化时，Email自动变化。
  #### 效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
  `;Desc1=`
  #### 启用填充主表
  - 当选项发生变化后，同表单的其他控件的数据需要变化，我们把这样的行为称为其他控件填充。
  - 点击设置进入详细设置页面。
  #### 应用场景
  - **选择操作员**：需要把操作员的电话、邮件填充到主表其他字段里面，需要把操作员的角色显示到下拉框里面。
  - **人员选择**：人员是一个下拉框，人员变动的时候，其他的控件也在跟着变动。
  - **产品选择**：选择产品后，自动填充产品的价格、规格等信息。
  #### 配置方式
  - **自定义设置**：通过自定义SQL或WebApi配置填充规则
  - **绑定查询**：使用已配置的查询作为数据源，点击"字段对应"按钮配置字段映射关系
  #### Key
  - **Key**：select ..字段.. from 表名 where No='@key'
  - **@Key**：No='@Key'为固定用法，代表下拉框选择项的No值，我们会替换为真实值，然后去查询。
  #### 枚举值
  - 如果填充的字段为枚举值，在设计字段的时候也要设计为枚举下拉。
  #### 配置图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrlSetting.png "屏幕截图.png") 
  #### 运行图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DDLFullCtrl/Img/DDLFullCtrl.png "屏幕截图.png") 
  #### 功能说明
  - 设置字段在值变化后，填充主表其他字段
  - 支持填充多个字段
  - 支持使用查询作为数据源
  #### 注意事项
  - 需要配置数据源，数据源必须包含填充所需的字段
  - 填充字段的名称必须与目标字段名称匹配
  - 字段值变化时，会自动触发填充
  - 使用"绑定查询"时，需要先配置查询，然后点击"字段对应"配置字段映射关系
  `};export{u as GPE_FullDataBody};