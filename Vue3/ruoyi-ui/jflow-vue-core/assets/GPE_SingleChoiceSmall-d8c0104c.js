var m=Object.defineProperty;var r=(l,i,e)=>i in l?m(l,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):l[i]=e;var n=(l,i,e)=>(r(l,typeof i!="symbol"?i+"":i,e),e);import{a as g,M as s}from"./MapExt-1de51b77.js";import{PageBaseGroupEdit as a}from"./PageBaseGroupEdit-287607fe.js";import{SysEnumMains as c}from"./SysEnumMain-c3e51a4c.js";import{SFTables as S}from"./SFTable-39daafd0.js";import"./index-68beeb37.js";import"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";import"./SysEnum-6cbfb178.js";import"./SFDBSrc-b5a81cac.js";import"./BSEntity-04e1e554.js";class A extends a{constructor(){super("GPE_SingleChoiceSmall");n(this,"Desc0",`
  #### 帮助
   - 就是用户录入相对固定的文本时，在文本框里提前输入相关的选项，可以直接进行单项选择。
  #### 应用场景
   - 比如，请假类型，出行方式等
  #### 效果图
  - 按文本输入的值
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall1.png "屏幕截图.png")
  - 按系统外键表计算
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")
  `);n(this,"Desc1",`
  #### 说明
   - 值用逗号分开,比如: 飞机,火车,轮船,火箭,其他
  #### 配置图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmallPeizhi.png "屏幕截图.png") 
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall1.png "屏幕截图.png")
  
  `);n(this,"Desc2",`
  #### 说明
   - 系统用枚举值作为该字段的单选
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")

  `);n(this,"Desc3",`
  #### 说明
   - 系统用系统外键作为该字段的单选
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")
  
  `);this.PageTitle="小范围单选"}Init(){this.entity=new g,this.KeyOfEn=s.DoWay,this.AddGroup("A","小范围单选"),this.Blank("0","不设置",this.Desc0),this.SingleTB("1","按文本输入的值","Tag1",this.Desc1,""),this.SingleDDLEntities("2","按照枚举值","Tag1",this.Desc2,new c,!1),this.SingleDDLEntities("3","按照系统外键表计算","Tag1",this.Desc3,new S,!1),this.SingleTBSQL("4","按照SQL计算","Tag4","查询sql返回No,Name两列")}AfterSave(e,t){if(e==t)throw new Error("Method not implemented.")}BtnClick(e,t,o){if(e==t||e===o)throw new Error("Method not implemented.")}}export{A as GPE_SingleChoiceSmall};
