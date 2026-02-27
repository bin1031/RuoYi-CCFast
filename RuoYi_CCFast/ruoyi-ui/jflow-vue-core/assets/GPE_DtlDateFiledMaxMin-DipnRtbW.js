var m=Object.defineProperty;var c=(i,e,t)=>e in i?m(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var p=(i,e,t)=>c(i,typeof e!="symbol"?e+"":e,t);var l=(i,e,t)=>new Promise((s,r)=>{var D=a=>{try{n(t.next(a))}catch(o){r(o)}},M=a=>{try{n(t.throw(a))}catch(o){r(o)}},n=a=>a.done?s(a.value):Promise.resolve(a.value).then(D,M);n((t=t.apply(i,e)).next())});import{GPEDtlDateFiledMaxMin as d}from"./GPEDtlDateFiledMaxMin-ghiGgPcS.js";import{M as F,a as g}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class f extends h{constructor(){super("GPE_DtlDateFiledMaxMin");p(this,"Desc0",`
  #### 禁用从表日期计算
  - 不对从表日期列进行计算，主表字段不会自动更新。
  - 适用于不需要从表日期计算的场景。
  #### 求从表日期说明
  - **功能**：对从表的列的日期字段，进行求最大、求最小显示到主表数据上。
  - **应用场景**：订单最早日期、订单最晚日期等需要从从表日期列获取最大或最小值的场景。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/GPE_DtlDateFiledMaxMin.png "求最大最小") 
  `);p(this,"Desc1",`
  #### 启用从表日期计算设置
  - 对从表的列的日期字段，进行求最大、求最小显示到主表数据上。
  - 点击设置进入详细设置页面。
  #### 计算类型
  - **求最大**：获取从表指定日期列的最大值（最晚日期）
  - **求最小**：获取从表指定日期列的最小值（最早日期）
  #### 使用场景示例
  - **订单最早日期**：主表"订单最早日期" = 从表所有"日期"列的最小值
  - **订单最晚日期**：主表"订单最晚日期" = 从表所有"日期"列的最大值
  - **合同开始日期**：主表"合同开始日期" = 从表所有"开始日期"列的最小值
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/GPE_DtlDateFiledMaxMin.png "求最大最小") 
  #### 注意事项
  - 仅对日期类型的列有效
  - 从表数据变化时，主表字段会自动重新计算
  - 支持多个从表日期列的计算
  `);this.PageTitle="求从表日期"}Init(){return l(this,null,function*(){this.entity=new F,this.KeyOfEn=g.DoWay,yield this.entity.InitDataForMapAttr("DateFiledMaxMin",this.GetRequestVal("PKVal")),this.AddGroup("A","求从表日期"),this.Blank("0","禁用",this.Desc0),this.AddEntity("1","启用设置",new d,this.Desc1)})}BtnClick(t,s,r){}AfterSave(t,s){return l(this,null,function*(){})}}export{f as GPE_DtlDateFiledMaxMin};
