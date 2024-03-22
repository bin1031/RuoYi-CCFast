var D=Object.defineProperty;var P=(a,r,t)=>r in a?D(a,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[r]=t;var u=(a,r,t)=>(P(a,typeof r!="symbol"?r+"":r,t),t);var n=(a,r,t)=>new Promise((p,i)=>{var m=e=>{try{o(t.next(e))}catch(s){i(s)}},c=e=>{try{o(t.throw(e))}catch(s){i(s)}},o=e=>e.done?p(e.value):Promise.resolve(e.value).then(m,c);o((t=t.apply(a,r)).next())});import{PageBaseGroupNew as d,GPNReturnObj as l,GPNReturnType as f}from"./PageBaseGroupNew-BOCbk3bG.js";import h from"./BSEntity-NhA5yziU.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./ParamsUtils-BD2HO9t6.js";import"./ParamUtils-CdePk7Gp.js";class b extends d{constructor(){super("GPN_MapDataVer");u(this,"Docs0",`
  #### 帮助
  - 表单版本.
  - 记录表单目前的版本号。包括创建人，创新时间等信息。
  - 当表单增加了字段后，可以创建新的版本，而再运行此表单时，所运行的版本号就为新的版本号。
  - 在一个时间内只有一个运行的版本，所运行的版本不一定是最新的版本。
  
  #### 应用场景
  - 比如出库流程，当运行一段时间后，需要增加出库商品批号。当在表单中增加这个字段后，就可以在表单属性中增加一个新的版本号。
  - 那么再进行出库操作时，就运行新版本的表单。

  #### 数据结构

  - 新增数据版本后，数据信息存入到AtPara字段里.

`);this.PageTitle="新建表单版本",this.ForEntityClassID="TS.FrmUI.MapDataVer"}Init(){this.AddGroup("A","新建表单版本"),this.AddBlank("0","新建表单版本",this.Docs0)}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,p,i,m,c){return n(this,null,function*(){if(window.confirm("您确定要创建新版本吗？")==!1)return;const o=this.RequestVal("RefPKVal"),e=new h("BP.Sys.MapData",o);yield e.Init();const s=yield e.DoMethodReturnString("CreateMapDataVer");return new l(f.Message,s)})}}export{b as GPN_MapDataVer};
