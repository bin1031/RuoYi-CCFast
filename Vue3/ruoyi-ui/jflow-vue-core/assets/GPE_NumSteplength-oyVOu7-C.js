var u=Object.defineProperty;var c=(i,r,t)=>r in i?u(i,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[r]=t;var h=(i,r,t)=>(c(i,typeof r!="symbol"?r+"":r,t),t);var g=(i,r,t)=>new Promise((m,p)=>{var o=e=>{try{s(t.next(e))}catch(a){p(a)}},n=e=>{try{s(t.throw(e))}catch(a){p(a)}},s=e=>e.done?m(e.value):Promise.resolve(e.value).then(o,n);s((t=t.apply(i,r)).next())});import{MapAttr as S}from"./MapAttr-D95kUl-i.js";import{b as f,a as l}from"./MapExt-lF73L-GZ.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-BS6iQcqG.js";import"./UAC-CQQW0w-B.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Entities-B_wY8bsy.js";import"./Events-BFY56zvK.js";import"./SFTable-C-uGSGg9.js";import"./EntityNoName-BfU375Wb.js";import"./SFDBSrc-DogFmeGs.js";import"./BSEntity-NhA5yziU.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";class Z extends A{constructor(){super("GPE_NumSteplength");h(this,"Desc1",` 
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
