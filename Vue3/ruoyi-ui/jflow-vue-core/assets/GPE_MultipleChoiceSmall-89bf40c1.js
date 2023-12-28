var p=Object.defineProperty;var r=(l,i,e)=>i in l?p(l,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[i]=e;var t=(l,i,e)=>(r(l,typeof i!="symbol"?i+"":i,e),e);import{a as s,M as n}from"./MapExt-1de51b77.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-287607fe.js";import{SysEnumMains as c}from"./SysEnumMain-c3e51a4c.js";import{SFTables as g}from"./SFTable-39daafd0.js";import"./index-68beeb37.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SysEnum-6cbfb178.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";class A extends a{constructor(){super("GPE_MultipleChoiceSmall");t(this,"Desc0",`
  #### 帮助
   - 就是用户录入相对固定的文本时，在文本框里提前输入相关的选项，可以直接进行多选操作。
  #### 应用场景
   - 比如，请假类型，出行方式等
  #### 效果图
  - 按文本输入的值
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall1.png "屏幕截图.png")
  - 按系统外键表计算
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")

  `);t(this,"Desc1",`
  #### 说明
  值用逗号分开,比如: 飞机,火车,轮船,火箭,其他 
  #### 配置图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmallPeizhi.png "屏幕截图.png")
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall1.png "屏幕截图.png")
  
  `);t(this,"Desc2",`
  #### 说明
  系统用枚举值作为该字段的多选.
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")
  
  `);t(this,"Desc3",`
  #### 说明
  系统用系统外键作为该字段的多选.
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")
  
  `);this.PageTitle="小范围多选"}Init(){this.entity=new s,this.KeyOfEn=n.DoWay,this.AddGroup("A","小范围多选"),this.Blank("0","不设置",this.Desc0),this.SingleTB("1","按文本输入的值","Tag1",this.Desc1,""),this.SingleDDLEntities("2","按照枚举值","Tag1",this.Desc2,new c,!1),this.SingleDDLEntities("3","按照系统外键表计算","Tag1",this.Desc3,new g,!1),this.SingleTBSQL("4","按照SQL计算","Tag4","查询sql返回No,Name两列")}AfterSave(e,o){if(e==o)throw new Error("Method not implemented.")}BtnClick(e,o,m){if(e==o||e===m)throw new Error("Method not implemented.")}}export{A as GPE_MultipleChoiceSmall};
