var c=Object.defineProperty;var D=(r,i,t)=>i in r?c(r,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[i]=t;var a=(r,i,t)=>(D(r,typeof i!="symbol"?i+"":i,t),t);var l=(r,i,t)=>new Promise((o,e)=>{var m=p=>{try{n(t.next(p))}catch(s){e(s)}},d=p=>{try{n(t.throw(p))}catch(s){e(s)}},n=p=>p.done?o(p.value):Promise.resolve(p.value).then(m,d);n((t=t.apply(r,i)).next())});import{a as F,b as u}from"./MapExt-B0932w4C.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-DgcXJ_Ar.js";import{GPEDateFieldInputRole as g}from"./GPEDateFieldInputRole-C0cM1rcn.js";import{MapAttr as h}from"./MapAttr-By9RhnnK.js";import"./UAC-BKWMK1_Q.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Map-CxAiKTAd.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DLHOqlKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-C9c3Ls-H.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./EntityMyPK-DjObvKaj.js";import"./Entities-CWTuYybL.js";import"./SFTable-5u9VD-RD.js";import"./EntityNoName-BQlRc5nK.js";import"./SFDBSrc-CDcY4riA.js";import"./BSEntity-CrY6xuqO.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./Events-D9tOL1Ad.js";class tt extends E{constructor(){super("GPE_DateFieldInputRole");a(this,"Desc0",` 
  #### 帮助
   - 不限制，对于日期型数据，不做任何限制。
   - 不能输入历史日期：不是输入之前的日期，只能输入当前日期以及未来日期。
   - 只能输入指定运算符(如大于等于)指定字段的日期，比如请假结束日期，就不能小于请假开始日期。
  #### 应用场景
   - 多数用于对日期有要求的字段，比如请假单，销假单，疫情信息上报日期等。
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRole.png "日期限制.png") 
  `);a(this,"Desc1",`
  #### 帮助 
  1. 历史日期禁止输入。
  2. 比如请假日期从,对于当前人员来说,不能输入历史日期。
....`);a(this,"Desc2",` 
  #### 帮助
  1. 比如: 请假日期到，不能大于请假日期从。
  2. 用于限制一个时间点要大于指定字段的时间点。
  #### 配置图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRoleSetting.png "日期限制.png") 
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/DateFieldInputRole/Img/DateFiledInptRole.png "日期限制.png") 
`);this.PageTitle="输入值限制"}Init(){return l(this,null,function*(){this.KeyOfEn=F.DoWay;const t=this.GetRequestVal("PKVal"),o=new h(t);yield o.Retrieve();const e=new u,m="DateFieldInputRole";e.MyPK=o.MyPK+"_"+m,(yield e.RetrieveFromDBSources())==0&&(e.FK_MapData=o.FK_MapData,e.DoWay=0,e.ExtType=m,e.AttrOfOper=o.KeyOfEn,e.Tag1=1,yield e.Insert()),this.entity=e,this.AddGroup("A","日期输入值限制"),this.Blank("0","不限制",this.Desc0),this.Blank("1","不能输入历史日期,只能输入当前日期以及未来日期.",this.Desc1),this.AddEntity("2","只能输入指定运算符(如大于等于)指定字段的日期",new g,this.Desc2)})}AfterSave(t,o){if(t==o)throw new Error("Method not implemented.")}BtnClick(t,o,e){if(t==o||t===e)throw new Error("Method not implemented.")}}export{tt as GPE_DateFieldInputRole};
