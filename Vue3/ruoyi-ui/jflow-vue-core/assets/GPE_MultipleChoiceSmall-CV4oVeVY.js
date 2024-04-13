var h=Object.defineProperty;var g=(e,t,i)=>t in e?h(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var m=(e,t,i)=>(g(e,typeof t!="symbol"?t+"":t,i),i);var s=(e,t,i)=>new Promise((l,p)=>{var n=o=>{try{r(i.next(o))}catch(a){p(a)}},c=o=>{try{r(i.throw(o))}catch(a){p(a)}},r=o=>o.done?l(o.value):Promise.resolve(o.value).then(n,c);r((i=i.apply(e,t)).next())});import{f as u,e as M,i as S}from"./Map-CV7g1c7m.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-DMFJHAQk.js";import{SysEnumMains as C}from"./SysEnumMain-BSYLjhY6.js";import"./Attrs-BJGdUTzy.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-Co6YmCWq.js";import"./entry/index-DYiKYbb9-1712995621163.js";import"./vue-D_JyjWda.js";import"./antd-BpIQzwDt.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-D34y_6Wk.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-BTQWhsy5.js";import"./Attr-DcpvuTNZ.js";import"./Config-DX-PNn_l.js";import"./UAC-VFI77870.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D_U-k6Wz.js";import"./EnMapExt-CZrMjlo3.js";import"./EntityMyPK-CRo-VxAb.js";import"./Entities-Cvq59Y9g.js";import"./EntityNoName-BwMautX2.js";import"./BSEntity-DPXERJ0s.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./SysEnum-DSZA6dRR.js";class Y extends E{constructor(){super("GPE_MultipleChoiceSmall");m(this,"Desc0",`
  #### 帮助
   - 就是用户录入相对固定的文本时，在文本框里提前输入相关的选项，可以直接进行多选操作。
  #### 应用场景
   - 比如，请假类型，出行方式等
  #### 效果图
  - 按文本输入的值
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall1.png "屏幕截图.png")
  - 按系统外键表计算
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")

  `);m(this,"Desc1",`
  #### 说明
  值用逗号分开,比如: 飞机,火车,轮船,火箭,其他 
  #### 配置图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmallPeizhi.png "屏幕截图.png")
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall1.png "屏幕截图.png")
  
  `);m(this,"Desc2",`
  #### 说明
  系统用枚举值作为该字段的多选.
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")
  
  `);m(this,"Desc3",`
  #### 说明
  系统用系统外键作为该字段的多选.
  #### 效果图
  ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/MultipleChoiceSmall/Img/MultipleChoiceSmall.png "屏幕截图.png")
  
  `);this.PageTitle="小范围多选"}Init(){return s(this,null,function*(){this.entity=new u,this.KeyOfEn=M.DoWay,yield this.entity.InitDataForMapAttr("MultipleChoiceSmall",this.GetRequestVal("PKVal")),this.AddGroup("A","小范围多选"),this.Blank("0","不设置",this.Desc0),this.SingleTB("1","按文本输入的值","Tag1",this.Desc1,""),this.SingleDDLEntities("2","按照枚举值","Tag1",this.Desc2,new C,!1),this.SingleDDLEntities("3","按照系统外键表计算","Tag1",this.Desc3,new S,!1),this.SingleTBSQL("4","按照SQL计算","Tag4","查询sql返回No,Name两列")})}AfterSave(i,l){if(i==l)throw new Error("Method not implemented.")}BtnClick(i,l,p){if(i==l||i===p)throw new Error("Method not implemented.")}}export{Y as GPE_MultipleChoiceSmall};
