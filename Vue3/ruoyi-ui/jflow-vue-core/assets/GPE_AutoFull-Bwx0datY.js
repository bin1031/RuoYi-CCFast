var A=Object.defineProperty;var c=(p,i,t)=>i in p?A(p,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):p[i]=t;var u=(p,i,t)=>(c(p,typeof i!="symbol"?i+"":i,t),t);var l=(p,i,t)=>new Promise((r,o)=>{var n=m=>{try{a(t.next(m))}catch(e){o(e)}},F=m=>{try{a(t.throw(m))}catch(e){o(e)}},a=m=>m.done?r(m.value):Promise.resolve(m.value).then(n,F);a((t=t.apply(p,i)).next())});import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-DgcXJ_Ar.js";import{D as d}from"./DataType-DLHOqlKk.js";import{b as s,a as g}from"./MapExt-B0932w4C.js";import{MapAttr as E}from"./MapAttr-By9RhnnK.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./entry/index-C7Nxf_nc-1712545174056.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Help-B-ydULcp.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-CB2hVmIm.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./UAC-BKWMK1_Q.js";import"./Map-CxAiKTAd.js";import"./Attrs-DwYWfaos.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-C9c3Ls-H.js";import"./RefMethod-DV_grMzs.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-fotiapvE.js";import"./EnMapExt-_2iDRNkm.js";import"./EntityMyPK-DjObvKaj.js";import"./Entities-CWTuYybL.js";import"./SFTable-5u9VD-RD.js";import"./EntityNoName-BQlRc5nK.js";import"./SFDBSrc-CDcY4riA.js";import"./BSEntity-CrY6xuqO.js";import"./Events-D9tOL1Ad.js";class $ extends h{constructor(){super("GPE_AutoFull");u(this,"Desc1",` 
  #### 帮助
  说明：自动计算就是对字段之前进行数学基本计算。可以对主表的字段进行计算，也可以对从表的字段进行计算。
  #### 应用场景
  定货时，有单位，有数量，自动求合计。
  #### 效果图
   - 主表计算-效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullzhuyanshi.png "屏幕截图.png") 
   - 从表计算-效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFull/Img/AutoFullcongBiaodan.png "屏幕截图.png")  
  `);u(this,"Desc2",` 
  #### 帮助
  1. 如果是主表: 就是主表字段之间的计算，比如: @A+@B
  2. 如果是从表: 表达式就是列之间的计算,比如: @DanJia*@ShuLiang
  3. 仅仅支持数值类型的计算，比如：float,int,decimal类型的数据字段。
  4. 字段表达式不区分大小写，比如: @DanJia*@ShuLiang与@danjia*@shuliang是一样的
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
....`);this.PageTitle="自动计算"}Init(){return l(this,null,function*(){this.entity=new s,this.KeyOfEn=g.DoWay;const t=this.GetRequestVal("PKVal"),r=new E(t);yield r.Retrieve();const o=new s,n="AutoFull";o.MyPK=r.MyPK+"_"+n,(yield o.RetrieveFromDBSources())==0&&(o.FK_MapData=r.FK_MapData,o.DoWay=0,o.ExtType=n,o.AttrOfOper=r.KeyOfEn,o.Tag1=1,yield o.Insert()),this.entity=o,this.AddGroup("A","自动计算"),this.Blank("0","禁用",this.Desc1),this.SingleTB("1","启用自动计算",g.Tag,this.Desc2,"格式:@DanJia*@JinE",d.AppString)})}AfterSave(t,r){if(t==r)throw new Error("Method not implemented.")}BtnClick(t,r,o){if(t==r||t===o)throw new Error("Method not implemented.")}}export{$ as GPE_AutoFull};
