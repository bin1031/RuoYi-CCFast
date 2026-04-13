import{cN as e,db as t,hD as n,mD as r}from"./mobile-app-CtoiDAbU.js";import{t as i}from"./GPEDateFieldInputRole-BVSgj9-A.js";var a=class extends t{constructor(){super(`GPE_DateFieldInputRole`),this.PageTitle=`输入值限制`}async Init(){this.KeyOfEn=n.DoWay;let t=new e(this.GetRequestVal(`PKVal`));await t.Retrieve();let a=new r;a.MyPK=t.MyPK+`_DateFieldInputRole`,await a.RetrieveFromDBSources()==0&&(a.FK_MapData=t.FK_MapData,a.DoWay=0,a.ExtType=`DateFieldInputRole`,a.AttrOfOper=t.KeyOfEn,a.Tag1=1,await a.Insert()),this.entity=a,this.AddGroup(`A`,`日期输入值限制`),this.Blank(`0`,`不限制`,this.Desc0),this.Blank(`1`,`不能输入历史日期,只能输入当前日期以及未来日期.`,this.Desc1),this.AddEntity(`2`,`只能输入指定运算符(如大于等于)指定字段的日期`,new i,this.Desc2)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
  #### 不限制日期输入
  - 对于日期型数据，不做任何限制，用户可以输入任意日期。
  - 适用于不需要日期限制的场景。
  #### 日期限制说明
  - **不能输入历史日期**：不能输入之前的日期，只能输入当前日期以及未来日期。
  - **只能输入指定运算符指定字段的日期**：比如请假结束日期，就不能小于请假开始日期。
  #### 应用场景
  - 多数用于对日期有要求的字段，比如请假单、销假单、疫情信息上报日期等。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRole.png "日期限制.png") 
  `;Desc1=`
  #### 不能输入历史日期
  - 历史日期禁止输入，只能输入当前日期以及未来日期。
  - **示例**：比如请假日期从，对于当前人员来说，不能输入历史日期。
  #### 使用场景
  - 请假日期：不能输入过去的日期
  - 上报日期：不能输入历史日期
  - 任何需要限制不能输入历史日期的场景
  #### 限制规则
  - 只能输入当前日期（今天）及未来日期
  - 历史日期（昨天及更早）会被拒绝
  - 系统会自动验证日期范围
  `;Desc2=`
  #### 只能输入指定运算符指定字段的日期
  - 限制日期必须满足与指定字段的日期关系（如大于等于、大于、等于等）。
  - **示例**：请假日期到，不能小于请假开始日期（即必须大于等于请假开始日期）。
  - **用途**：用于限制一个时间点要大于（或等于）指定字段的时间点。
  #### 使用场景
  - **请假单**：请假结束日期 >= 请假开始日期
  - **合同**：合同结束日期 >= 合同开始日期
  - **任何需要日期范围验证的场景**
  #### 配置图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRoleSetting.png "日期限制.png") 
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRole.png "日期限制.png") 
  #### 支持的运算符
  - 大于等于（>=）：日期必须大于等于指定字段的日期
  - 大于（>）：日期必须大于指定字段的日期
  - 等于（=）：日期必须等于指定字段的日期
  - 小于等于（<=）：日期必须小于等于指定字段的日期
  - 小于（<）：日期必须小于指定字段的日期
  #### 注意事项
  - 需要指定参考字段（如请假开始日期）
  - 需要选择运算符（如大于等于）
  - 系统会在用户输入时自动验证日期关系
  `};export{a as GPE_DateFieldInputRole};