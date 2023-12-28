var p=Object.defineProperty;var s=(t,i,e)=>i in t?p(t,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[i]=e;var r=(t,i,e)=>(s(t,typeof i!="symbol"?i+"":i,e),e);import{a as m,M as n}from"./MapExt-1de51b77.js";import{PageBaseGroupEdit as M}from"./PageBaseGroupEdit-287607fe.js";import"./index-68beeb37.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SFTable-39daafd0.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";class X extends M{constructor(){super("GPE_RMBDaXie");r(this,"Desc0",`
  #### 帮助
   - 定义：当前输入金额类型的数据，要实现对其他只读的文本框进行大写输出。
   - 比如: 在一个金额类型或者数值类型的字段输入输入时自动，在另外一个文本框上显示该输入值的人民币大写.
   - 经常用于打印，要求输入人民币大写的场景.
   #### 效果图
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXieyanshi.png "屏幕截图.png") 

   ### 配置图
   - 配置图例1
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXie1.png "屏幕截图.png") 
   - 配置图例2
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXie2.png "屏幕截图.png") 
   - 配置图例3
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXie.png "屏幕截图.png") 
   - 运行图例
   ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXieyanshi.png "屏幕截图.png") 
 
   `);r(this,"Desc1",`
  #### 帮助
   - 不启用：不对其他文本框实现大写转换.
   - 人民币大写：当前输入金额类型的数据，要实现对其他只读的文本框进行大写输出。
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXieyanshi.png "屏幕截图.png") 
  `);this.PageTitle="人民币大写"}Init(){this.entity=new m,this.KeyOfEn=n.DoWay,this.AddGroup("A","人民币大写"),this.Blank("0","不启用",this.Desc0);const e=`SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData='@FK_MapData' AND MyDataType=1
    AND UIVisible=1`;this.SingleDDLSQL("1","选择只读的String字段",n.Tag,this.Desc0,e,!1)}AfterSave(e,a){if(e==a)throw new Error("Method not implemented.")}BtnClick(e,a,o){if(e==a||e===o)throw new Error("Method not implemented.")}}export{X as GPE_RMBDaXie};
