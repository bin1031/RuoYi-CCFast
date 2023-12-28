var l=Object.defineProperty;var p=(i,o,t)=>o in i?l(i,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[o]=t;var r=(i,o,t)=>(p(i,typeof o!="symbol"?o+"":o,t),t);import{PageBaseGroupEdit as m}from"./PageBaseGroupEdit-287607fe.js";import{bS as g}from"./index-68beeb37.js";import{a,M as u}from"./MapExt-1de51b77.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";class f extends m{constructor(){super("GPE_AutoFull");r(this,"Desc1",` 
  #### 帮助
  说明：自动计算就是对字段之前进行数学基本计算。可以对主表的字段进行计算，也可以对从表的字段进行计算。
  #### 应用场景
  定货时，有单位，有数量，自动求合计。
  #### 效果图
   - 主表计算-效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhuyanshi.png "屏幕截图.png") 
   - 从表计算-效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullcongBiaodan.png "屏幕截图.png")  
  `);r(this,"Desc2",` 
  #### 帮助
  1. 如果是主表: 就是主表字段之间的计算，比如: @A+@B
  2. 如果是从表: 表达式就是列之间的计算,比如: @DanJia*@ShuLiang
  3. 仅仅支持数值类型的计算，比如：float,int,decimal类型的数据字段。
  #### 主表自动计算-图例
  - 配置图例1
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhu.png "屏幕截图.png") 
  - 配置图例2
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhu1.png "屏幕截图.png") 
  - 运行效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhuyanshi.png "屏幕截图.png") 
  #### 从表自动计算-图例

  - 配置图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullCong1.png "屏幕截图.png") 


  - 运行效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullcongBiaodan.png "屏幕截图.png") 
....`);this.PageTitle="自动计算"}Init(){this.entity=new a,this.KeyOfEn=u.DoWay,this.AddGroup("A","自动计算"),this.Blank("0","禁用",this.Desc1),this.SingleTB("1","启用自动计算",u.Tag,this.Desc2,"格式:@DanJia*@JinE",g.AppString)}AfterSave(t,n){if(t==n)throw new Error("Method not implemented.")}BtnClick(t,n,e){if(t==n||t===e)throw new Error("Method not implemented.")}}export{f as GPE_AutoFull};
