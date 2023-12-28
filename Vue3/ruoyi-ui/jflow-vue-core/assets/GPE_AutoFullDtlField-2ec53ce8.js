var n=Object.defineProperty;var u=(i,o,t)=>o in i?n(i,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[o]=t;var l=(i,o,t)=>(u(i,typeof o!="symbol"?o+"":o,t),t);import{a as m,M as p}from"./MapExt-1de51b77.js";import{PageBaseGroupEdit as F}from"./PageBaseGroupEdit-287607fe.js";import{GPEAutoFullDtlField as s}from"./GPEAutoFullDtlField-9ab94555.js";import"./index-68beeb37.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";class f extends F{constructor(){super("GPE_AutoFullDtlField");l(this,"Desc0",`
  #### 帮助
   - 不启用：不对主表字段进行从表列的数学计算。
   - 对从表列求值：当前是主表字段，对从表的列进行求和、平均、最大、最小计算. 
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFull.png "屏幕截图.png") 
  `);l(this,"Desc1",`

  #### 帮助
  - 当前是主表字段，对从表的列进行求和、平均、最大、最小计算.  
  - 点击设置进入详细设置.
  - 配置图例1
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFullBiaodan.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFullBiaodan2.png "屏幕截图.png") 

  - 运行图例
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFull.png "屏幕截图.png") 

  `);this.PageTitle="对从表列求值"}Init(){this.entity=new m,this.KeyOfEn=p.DoWay,this.AddGroup("A","对从表列求值"),this.Blank("0","不启用",this.Desc0),this.AddEntity("1","启用设置",new s,this.Desc1)}AfterSave(t,e){if(t==e)throw new Error("Method not implemented.")}BtnClick(t,e,r){if(t==e||t===r)throw new Error("Method not implemented.")}}export{f as GPE_AutoFullDtlField};
