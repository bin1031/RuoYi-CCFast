import{db as e,hD as t,mD as n}from"./mobile-app-CtoiDAbU.js";import{t as r}from"./GPEReqDays-D-ekcDGl.js";var i=class extends e{constructor(){super(`GPE_ReqDays`),this.PageTitle=`求两个日期之差`}async Init(){this.entity=new n,this.KeyOfEn=t.DoWay,await this.entity.InitDataForMapAttr(`ReqDays`,this.GetRequestVal(`PKVal`)),this.AddGroup(`A`,`求两个日期之差`),this.Blank(`0`,`不启用`,this.Desc0),this.AddEntity(`1`,`选择日期`,new r,this.Desc1)}AfterSave(e,t){}BtnClick(e,t,n){}Desc0=`
  #### 不启用日期差计算
  - 不进行日期差计算，字段值需要手动输入。
  - 适用于不需要自动计算日期差的场景。
  #### 求两个日期之差说明
  - **计算规则**：对两个日期求差，日期1 - 日期2 = 天数。
  - **结果类型**：得出的值是一个整形的数值。
  - **应用场景**：根据请假日期从、请假日期到自动计算请假天数。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  `;Desc1=`
  #### 选择日期计算差值
  - 配置两个日期字段，自动计算日期差值。
  - 点击设置进入详细设置页面。
  #### 应用场景
  - **请假单**：在请假单中，根据请假日期从、请假日期到的差值，自动计算请假天数。
  - **合同期限**：根据合同开始日期、合同结束日期自动计算合同期限。
  - **任何需要计算两个日期差值的场景**
  #### 计算规则
  - **日期1 - 日期2 = 天数**（整数）
  - 得出的值是一个整形的数值
  - 如果日期1早于日期2，结果为负数
  #### 配置图例
  - 配置图例1
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysBiaodan2.png "屏幕截图.png") 
  #### 运行图例
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/ReqDays/Img/ReqDaysYanshi.png "屏幕截图.png") 
  #### 配置步骤
  1. 选择"选择日期"选项
  2. 点击设置进入详细配置页面
  3. 选择日期1字段（如：请假日期到）
  4. 选择日期2字段（如：请假日期从）
  5. 保存配置
  #### 注意事项
  - 两个日期字段必须存在且为日期类型
  - 日期变化时，差值会自动重新计算
  - 结果字段必须是数值类型
  `};export{i as GPE_ReqDays};