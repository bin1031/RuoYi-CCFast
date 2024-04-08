var u=Object.defineProperty;var c=(i,r,t)=>r in i?u(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var h=(i,r,t)=>(c(i,typeof r!="symbol"?r+"":r,t),t);var g=(i,r,t)=>new Promise((m,p)=>{var o=e=>{try{s(t.next(e))}catch(a){p(a)}},n=e=>{try{s(t.throw(e))}catch(a){p(a)}},s=e=>e.done?m(e.value):Promise.resolve(e.value).then(o,n);s((t=t.apply(i,r)).next())});import{MapAttr as S}from"./MapAttr-By9RhnnK.js";import{b as f,a as l}from"./MapExt-B0932w4C.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-DgcXJ_Ar.js";import"./UAC-BKWMK1_Q.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Map-CxAiKTAd.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DLHOqlKk.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-C9c3Ls-H.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./EntityMyPK-DjObvKaj.js";import"./Entities-CWTuYybL.js";import"./Events-D9tOL1Ad.js";import"./SFTable-5u9VD-RD.js";import"./EntityNoName-BQlRc5nK.js";import"./SFDBSrc-CDcY4riA.js";import"./BSEntity-CrY6xuqO.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class Z extends A{constructor(){super("GPE_NumSteplength");h(this,"Desc1",` 
  #### 帮助
   - 定义: 为了方便用户数据采集，使用+ - 符号来完成文本框的数值数据录入, 点击+ - 一次的增量或者减量数据.
   - 比如: 设置步长为10，没点击一次+ 文本框的数值就在原来的数据上增加10.
   - 禁用步长： 文本框不是使用 + - 图标 不启用.
   #### 效果图
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/NumSteplength/Img/NumSteplength.png "屏幕截图.png")
  `);h(this,"Desc2",` 
  #### 帮助
  - 请输入步长参数,不能为0或负数.
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/NumSteplength/Img/NumSteplength.png "屏幕截图.png")

....`);this.PageTitle="步长输入"}Init(){this.entity=new f,this.KeyOfEn=l.DoWay,this.AddGroup("A","数值输入值限制"),this.Blank("0","禁用步长",this.Desc1),this.SingleTB("1","启用步长输入",l.Tag,this.Desc2,"格式:0.5")}BtnClick(t,m,p){if(t==m||t===p)throw new Error("Method not implemented.")}AfterSave(t,m){return g(this,null,function*(){var n;if(this.entity==null)return;const p=(n=this.entity)==null?void 0:n.AttrOfOper,o=new S(p);yield o.Retrieve(),t==="0"?o.SetPara("NumSteplength",""):o.SetPara("NumSteplength",this.entity.Tag)})}}export{Z as GPE_NumSteplength};
