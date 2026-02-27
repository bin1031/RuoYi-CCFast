var A=Object.defineProperty;var c=(i,o,t)=>o in i?A(i,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[o]=t;var l=(i,o,t)=>c(i,typeof o!="symbol"?o+"":o,t);var g=(i,o,t)=>new Promise((e,a)=>{var u=n=>{try{p(t.next(n))}catch(r){a(r)}},F=n=>{try{p(t.throw(n))}catch(r){a(r)}},p=n=>n.done?e(n.value):Promise.resolve(n.value).then(u,F);p((t=t.apply(i,o)).next())});import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-XA5NiGIs.js";import{bj as E,p as d}from"./entry/index-D1KiW6Ye-1772173619516.js";import{M as s,a as m}from"./MapExt-BqYiDMSK.js";import"./Help-D0bDMZWg.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class W extends h{constructor(){super("GPE_AutoFull");l(this,"Desc1",`
  #### 禁用自动计算
  - 不启用自动计算功能，字段值需要用户手动输入。
  - 适用于不需要自动计算的场景。
  #### 自动计算说明
  - 自动计算就是对字段之间进行数学基本计算。
  - 可以对主表的字段进行计算，也可以对从表的字段进行计算。
  #### 应用场景示例
  - 订货时，有单价，有数量，自动求合计金额。
  - 发票中，有金额，有税率，自动求税额。
  - 从表中，有单价和数量，自动求小计。
  #### 效果图
  - 主表计算效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhuyanshi.png "屏幕截图.png") 
  - 从表计算效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullcongBiaodan.png "屏幕截图.png")  
  `);l(this,"Desc2",`
  #### 启用自动计算
  - 通过表达式自动计算字段值，当相关字段值变化时自动重新计算。
  - **主表计算**：主表字段之间的计算，例如：@单价+@运费
  - **从表计算**：从表列之间的计算，例如：@单价*@数量
  - **仅支持数值类型**：float、int、decimal类型的数据字段
  - **表达式不区分大小写**：@DanJia*@ShuLiang 与 @danjia*@shuliang 是一样的
  #### 表达式格式
  - 加法：@字段1+@字段2
  - 减法：@字段1-@字段2
  - 乘法：@单价*@数量
  - 除法：@总金额/@数量
  - 混合运算：@单价*@数量+@运费
  #### 主表自动计算示例
  - 表达式：@单价*@数量
  - 说明：当"单价"或"数量"字段值变化时，"合计金额"字段会自动计算
  - 配置图例1
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhu.png "屏幕截图.png") 
  - 配置图例2
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhu1.png "屏幕截图.png") 
  - 运行效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhuyanshi.png "屏幕截图.png") 
  #### 从表自动计算示例
  - 表达式：@单价*@数量
  - 说明：在从表中，当"单价"或"数量"列的值变化时，"小计"列会自动计算
  - 配置图例
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullCong1.png "屏幕截图.png") 
  - 运行效果图
  ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullcongBiaodan.png "屏幕截图.png") 
  #### 注意事项
  - 仅支持数值类型字段的计算
  - 字段名使用 @字段名 格式，不区分大小写
  - 支持基本的四则运算：+、-、*、/
  - 计算会在相关字段值变化时自动触发
  `);this.PageTitle="自动计算"}Init(){return g(this,null,function*(){this.entity=new s,this.KeyOfEn=m.DoWay;const t=this.GetRequestVal("PKVal"),e=new E(t);yield e.Retrieve();const a=new s,u="AutoFull";a.MyPK=e.MyPK+"_"+u,(yield a.RetrieveFromDBSources())==0&&(a.FK_MapData=e.FK_MapData,a.DoWay=0,a.ExtType=u,a.AttrOfOper=e.KeyOfEn,a.Tag1=1,yield a.Insert()),this.entity=a,this.AddGroup("A","自动计算"),this.Blank("0","禁用",this.Desc1),this.SingleTB("1","启用自动计算",m.Tag,this.Desc2,"格式:@DanJia*@ShuLiang",d.AppString)})}AfterSave(t,e){}BtnClick(t,e,a){}}export{W as GPE_AutoFull};
