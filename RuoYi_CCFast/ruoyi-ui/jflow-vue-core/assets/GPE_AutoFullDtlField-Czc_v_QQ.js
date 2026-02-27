var m=Object.defineProperty;var g=(l,i,t)=>i in l?m(l,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):l[i]=t;var n=(l,i,t)=>g(l,typeof i!="symbol"?i+"":i,t);var p=(l,i,t)=>new Promise((o,a)=>{var s=e=>{try{r(t.next(e))}catch(u){a(u)}},F=e=>{try{r(t.throw(e))}catch(u){a(u)}},r=e=>e.done?o(e.value):Promise.resolve(e.value).then(s,F);r((t=t.apply(l,i)).next())});import{M as A,a as d}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as c}from"./PageBaseGroupEdit-XA5NiGIs.js";import{GPEAutoFullDtlField as D}from"./GPEAutoFullDtlField-mCVElVy8.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class f extends c{constructor(){super("GPE_AutoFullDtlField");n(this,"Desc0",`
  #### 不启用从表列求值
  - 不对主表字段进行从表列的数学计算。
  - 适用于不需要从表计算的场景。
  #### 对从表列求值说明
  - **功能**：当前是主表字段，对从表的列进行求和、平均、最大、最小计算。
  - **应用场景**：订单总金额、平均单价、最大数量等需要从从表计算的场景。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFull.png "屏幕截图.png") 
  `);n(this,"Desc1",`
  #### 启用从表列求值设置
  - 当前是主表字段，对从表的列进行求和、平均、最大、最小计算。
  - 点击设置进入详细设置页面。
  #### 计算类型
  - **求和（Sum）**：对从表指定列的所有值求和
  - **平均（Avg）**：对从表指定列的所有值求平均
  - **最大（Max）**：获取从表指定列的最大值
  - **最小（Min）**：获取从表指定列的最小值
  #### 使用场景示例
  - **订单总金额**：主表"订单总金额" = 从表所有"金额"列的和
  - **平均单价**：主表"平均单价" = 从表所有"单价"列的平均值
  - **最大数量**：主表"最大数量" = 从表"数量"列的最大值
  #### 配置图例
  - 配置图例1
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFullBiaodan.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFullBiaodan2.png "屏幕截图.png") 
  #### 运行图例
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFull.png "屏幕截图.png") 
  #### 注意事项
  - 仅对数值类型的列有效
  - 从表数据变化时，主表字段会自动重新计算
  - 支持多个从表列的计算
  `);this.PageTitle="对从表列求值"}Init(){return p(this,null,function*(){this.entity=new A,this.KeyOfEn=d.DoWay,yield this.entity.InitDataForMapAttr("NumEnterLimit",this.GetRequestVal("PKVal")),this.AddGroup("A","对从表列求值"),this.Blank("0","不启用",this.Desc0),this.AddEntity("1","启用设置",new D,this.Desc1)})}AfterSave(t,o){}BtnClick(t,o,a){}}export{f as GPE_AutoFullDtlField};
