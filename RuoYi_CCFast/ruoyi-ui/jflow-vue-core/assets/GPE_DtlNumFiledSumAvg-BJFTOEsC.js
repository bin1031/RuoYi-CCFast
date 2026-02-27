var o=Object.defineProperty;var F=(e,i,t)=>i in e?o(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t;var g=(e,i,t)=>F(e,typeof i!="symbol"?i+"":i,t);var n=(e,i,t)=>new Promise((s,m)=>{var r=l=>{try{a(t.next(l))}catch(u){m(u)}},p=l=>{try{a(t.throw(l))}catch(u){m(u)}},a=l=>l.done?s(l.value):Promise.resolve(l.value).then(r,p);a((t=t.apply(e,i)).next())});import{M as c,a as A}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as D}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class N extends D{constructor(){super("GPE_DtlNumFiledSumAvg");g(this,"Desc0",`
  #### 禁用统计显示
  - 不对从表列进行计算，从表底部不显示统计信息。
  - 适用于不需要统计显示的场景。
  #### 从表统计显示说明
  - **功能**：对从表的列，进行求和、求平均、求最大、求最小计算显示。
  - **显示位置**：求出来的数据呈现在从表的底部。
  - **适用范围**：对当前字段是从表有效。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtlXianshi.png "屏幕截图.png") 
  `);g(this,"Desc1",`
  #### 从表统计显示
  - 对从表的列，进行求和、求平均、求最大、求最小计算显示。
  - 求出来的数据呈现在从表的底部。
  - 对当前字段是从表有效。
  #### 统计类型
  - **显示合计**：在从表底部显示该列所有值的和
  - **显示平均数**：在从表底部显示该列所有值的平均数
  - **显示最大**：在从表底部显示该列的最大值
  - **显示最小**：在从表底部显示该列的最小值
  #### 使用场景示例
  - **订单明细**：在从表底部显示"金额"列的合计
  - **库存明细**：在从表底部显示"数量"列的平均数
  - **价格明细**：在从表底部显示"单价"列的最大值和最小值
  #### 配置图例
  - 配置图例1
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtl1.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtl.png "屏幕截图.png") 
  - 配置图例3
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtl2.png "屏幕截图.png") 
  #### 运行图例
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/DtlNumFiledSumAvg/Img/AutoFullDtlXianshi.png "屏幕截图.png") 
  #### 注意事项
  - 仅对数值类型的列有效
  - 统计结果显示在从表底部
  - 从表数据变化时，统计结果会自动更新
  - 可以同时配置多个统计类型
  `);this.PageTitle="求和,平均显示"}Init(){return n(this,null,function*(){this.entity=new c,this.KeyOfEn=A.DoWay,yield this.entity.InitDataForMapAttr("NumFiledSumAvg",this.GetRequestVal("PKVal")),this.AddGroup("A","从表数值统计显示"),this.Blank("0","禁用",this.Desc0),this.Blank("1","显示合计",this.Desc1),this.Blank("2","显示平均数",this.Desc1),this.Blank("3","显示最大",this.Desc1),this.Blank("4","显示最小",this.Desc1)})}BtnClick(t,s,m){}AfterSave(t,s){return n(this,null,function*(){})}}export{N as GPE_DtlNumFiledSumAvg};
