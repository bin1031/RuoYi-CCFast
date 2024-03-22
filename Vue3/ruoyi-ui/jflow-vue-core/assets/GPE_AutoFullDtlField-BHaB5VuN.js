var F=Object.defineProperty;var d=(o,i,t)=>i in o?F(o,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[i]=t;var n=(o,i,t)=>(d(o,typeof i!="symbol"?i+"":i,t),t);var u=(o,i,t)=>new Promise((m,p)=>{var s=r=>{try{e(t.next(r))}catch(l){p(l)}},a=r=>{try{e(t.throw(r))}catch(l){p(l)}},e=r=>r.done?m(r.value):Promise.resolve(r.value).then(s,a);e((t=t.apply(o,i)).next())});import{b as A,a as c}from"./MapExt-lF73L-GZ.js";import{PageBaseGroupEdit as g}from"./PageBaseGroupEdit-BS6iQcqG.js";import{GPEAutoFullDtlField as E}from"./GPEAutoFullDtlField-Ca5u43EY.js";import"./UAC-CQQW0w-B.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Entities-B_wY8bsy.js";import"./MapAttr-D95kUl-i.js";import"./Events-BFY56zvK.js";import"./SFTable-C-uGSGg9.js";import"./EntityNoName-BfU375Wb.js";import"./SFDBSrc-DogFmeGs.js";import"./BSEntity-NhA5yziU.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";class $ extends g{constructor(){super("GPE_AutoFullDtlField");n(this,"Desc0",`
  #### 帮助
   - 不启用：不对主表字段进行从表列的数学计算。
   - 对从表列求值：当前是主表字段，对从表的列进行求和、平均、最大、最小计算. 
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFull.png "屏幕截图.png") 
  `);n(this,"Desc1",`

  #### 帮助
  - 当前是主表字段，对从表的列进行求和、平均、最大、最小计算.  
  - 点击设置进入详细设置.
  - 配置图例1
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFullBiaodan.png "屏幕截图.png") 
  - 配置图例2
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFullBiaodan2.png "屏幕截图.png") 

  - 运行图例
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/AutoFullDtlField/Img/AutoFull.png "屏幕截图.png") 

  `);this.PageTitle="对从表列求值"}Init(){return u(this,null,function*(){this.entity=new A,this.KeyOfEn=c.DoWay,yield this.entity.InitDataForMapAttr("NumEnterLimit",this.GetRequestVal("PKVal")),this.AddGroup("A","对从表列求值"),this.Blank("0","不启用",this.Desc0),this.AddEntity("1","启用设置",new E,this.Desc1)})}AfterSave(t,m){if(t==m)throw new Error("Method not implemented.")}BtnClick(t,m,p){if(t==m||t===p)throw new Error("Method not implemented.")}}export{$ as GPE_AutoFullDtlField};
