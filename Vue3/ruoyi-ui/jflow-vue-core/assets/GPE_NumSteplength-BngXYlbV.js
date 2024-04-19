var u=Object.defineProperty;var c=(r,e,t)=>e in r?u(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var h=(r,e,t)=>(c(r,typeof e!="symbol"?e+"":e,t),t);var g=(r,e,t)=>new Promise((m,p)=>{var o=i=>{try{s(t.next(i))}catch(a){p(a)}},n=i=>{try{s(t.throw(i))}catch(a){p(a)}},s=i=>i.done?m(i.value):Promise.resolve(i.value).then(o,n);s((t=t.apply(r,e)).next())});import{f as S,e as l,a as f}from"./Map-BDrNqjlo.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-vkv4zwhQ.js";import"./Attrs-UKZio8KW.js";import"./EnumLab-DyYKi7wT.js";import"./entry/index-DAbfIRJ9-1713492720770.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attr-BZra1JAd.js";import"./Config-DX-PNn_l.js";import"./UAC-va2iRNfK.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DBXeaxMM.js";import"./EnMapExt-CaGanTpk.js";import"./EntityMyPK-DUW6R2Dr.js";import"./Entities-uf4CcVER.js";import"./EntityNoName-BofygSJI.js";import"./BSEntity-PnMnp-tP.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class j extends A{constructor(){super("GPE_NumSteplength");h(this,"Desc1",` 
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

....`);this.PageTitle="步长输入"}Init(){this.entity=new S,this.KeyOfEn=l.DoWay,this.AddGroup("A","数值输入值限制"),this.Blank("0","禁用步长",this.Desc1),this.SingleTB("1","启用步长输入",l.Tag,this.Desc2,"格式:0.5")}BtnClick(t,m,p){if(t==m||t===p)throw new Error("Method not implemented.")}AfterSave(t,m){return g(this,null,function*(){var n;if(this.entity==null)return;const p=(n=this.entity)==null?void 0:n.AttrOfOper,o=new f(p);yield o.Retrieve(),t==="0"?o.SetPara("NumSteplength",""):o.SetPara("NumSteplength",this.entity.Tag)})}}export{j as GPE_NumSteplength};
