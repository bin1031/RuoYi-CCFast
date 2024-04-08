var c=Object.defineProperty;var S=(e,t,i)=>t in e?c(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var r=(e,t,i)=>(S(e,typeof t!="symbol"?t+"":t,i),i);var a=(e,t,i)=>new Promise((m,l)=>{var g=o=>{try{p(i.next(o))}catch(n){l(n)}},s=o=>{try{p(i.throw(o))}catch(n){l(n)}},p=o=>o.done?m(o.value):Promise.resolve(o.value).then(g,s);p((i=i.apply(e,t)).next())});import{b as h,a as u}from"./MapExt-B0932w4C.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-DgcXJ_Ar.js";import{SysEnumMains as C}from"./SysEnumMain-CjS0TbxV.js";import{SFTables as d}from"./SFTable-5u9VD-RD.js";import"./UAC-BKWMK1_Q.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Map-CxAiKTAd.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DLHOqlKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-C9c3Ls-H.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./EntityMyPK-DjObvKaj.js";import"./Entities-CWTuYybL.js";import"./MapAttr-By9RhnnK.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./EntityNoName-BQlRc5nK.js";import"./SysEnum-DXDspkZL.js";import"./SFDBSrc-CDcY4riA.js";import"./BSEntity-CrY6xuqO.js";class ti extends E{constructor(){super("GPE_SingleChoiceSmall");r(this,"Desc0",`
  #### 帮助
   - 就是用户录入相对固定的文本时，在文本框里提前输入相关的选项，可以直接进行单项选择。
  #### 应用场景
   - 比如，请假类型，出行方式等
  #### 效果图
  - 按文本输入的值
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall1.png "屏幕截图.png")
  - 按系统外键表计算
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")
  `);r(this,"Desc1",`
  #### 说明
   - 值用逗号分开,比如: 飞机,火车,轮船,火箭,其他
  #### 配置图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmallPeizhi.png "屏幕截图.png") 
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall1.png "屏幕截图.png")
  
  `);r(this,"Desc2",`
  #### 说明
   - 系统用枚举值作为该字段的单选
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")

  `);r(this,"Desc3",`
  #### 说明
   - 系统用系统外键作为该字段的单选
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/SingleChoiceSmall/Img/SingleChouceSmall.png "屏幕截图.png")
  
  `);this.PageTitle="小范围单选"}Init(){return a(this,null,function*(){this.entity=new h,this.KeyOfEn=u.DoWay,yield this.entity.InitDataForMapAttr("SingleChoiceSmall",this.GetRequestVal("PKVal")),this.AddGroup("A","小范围单选"),this.Blank("0","不设置",this.Desc0),this.SingleTB("1","按文本输入的值","Tag1",this.Desc1,""),this.SingleDDLEntities("2","按照枚举值","Tag1",this.Desc2,new C,!1),this.SingleDDLEntities("3","按照系统外键表计算","Tag1",this.Desc3,new d,!1),this.SingleTBSQL("4","按照SQL计算","Tag4","查询sql返回No,Name两列")})}AfterSave(i,m){if(i==m)throw new Error("Method not implemented.")}BtnClick(i,m,l){if(i==m||i===l)throw new Error("Method not implemented.")}}export{ti as GPE_SingleChoiceSmall};
