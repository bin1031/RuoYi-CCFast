var E=Object.defineProperty;var y=(o,i,t)=>i in o?E(o,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[i]=t;var n=(o,i,t)=>(y(o,typeof i!="symbol"?i+"":i,t),t);var h=(o,i,t)=>new Promise((e,p)=>{var d=r=>{try{l(t.next(r))}catch(m){p(m)}},x=r=>{try{l(t.throw(r))}catch(m){p(m)}},l=r=>r.done?e(r.value):Promise.resolve(r.value).then(d,x);l((t=t.apply(o,i)).next())});import{f as O,e as a}from"./Map-BDrNqjlo.js";import{PageBaseGroupEdit as B}from"./PageBaseGroupEdit-vkv4zwhQ.js";import{LinkAttr as s}from"./LinkAttr-M4GeGiEq.js";import"./Attrs-UKZio8KW.js";import"./EnumLab-DyYKi7wT.js";import"./entry/index-DAbfIRJ9-1713492720770.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attr-BZra1JAd.js";import"./Config-DX-PNn_l.js";import"./UAC-va2iRNfK.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DBXeaxMM.js";import"./EnMapExt-CaGanTpk.js";import"./EntityMyPK-DUW6R2Dr.js";import"./Entities-uf4CcVER.js";import"./EntityNoName-BofygSJI.js";import"./BSEntity-PnMnp-tP.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class v extends B{constructor(){super("GPE_ReadOnlyLink");n(this,"Desc0",`
  #### 帮助
  - 定义: 对输入的字段进行详尽的描述，文字特别多，就需要此功能.
  - 比如: 项目申报流程中，对项目的预期效益进行描述.
  #### 效果图
  - 暂无
  `);n(this,"HelpInfo",`
  #### 帮助 
  - 请输入该字段的详细描述信息.
  - 支持markdown 语法, 支持html.
  #### 图例
  - 暂无
  #### 运行图
  - 暂无
  `);n(this,"UrlRightOpen",`
  #### 帮助 
  - 请输入该字段的详细描述信息.
  - 支持markdown 语法, 支持html.
  #### 图例
  - 暂无
  #### 运行图
  - 暂无
  `);n(this,"UrlOpen",`
  #### 帮助 
  - 请输入该字段的详细描述信息.
  - 格式: http://11.112.11.2/xx.do?DoType=xx&JinE=@JinE&BianHao=@BillNo
  - 解析后的格式: http://11.112.11.2/xx.do?DoType=xx&JinE=123.99&BianHao=100-02
  - 解析说明, @BillNo,@JinE 就是字段名. 解析的时候，会把字段名替换掉.
  #### 图例
  - 暂无
  #### 运行图
  - 暂无
  `);n(this,"UrlWinOpen",`
  #### 帮助 
  - 请输入该字段的详细描述信息.
  - 格式: http://11.112.11.2/xx.do?DoType=xx&JinE=@JinE&BianHao=@BillNo
  - 解析后的格式: http://11.112.11.2/xx.do?DoType=xx&JinE=123.99&BianHao=100-02
  - 解析说明, @BillNo,@JinE 就是字段名. 解析的时候，会把字段名替换掉.
  #### 图例
  - 暂无
  #### 运行图
  - 暂无
  `);this.PageTitle="字段值链接"}Init(){return h(this,null,function*(){this.entity=new O,this.KeyOfEn=a.DoWay,yield this.entity.InitDataForMapAttr("ReadOnlyLink",this.GetRequestVal("PKVal")),this.AddGroup("A","字段值链接"),this.Blank("0","禁用",this.Desc0),this.SingleTextArea("HelpInfo","弹出帮助信息",a.Doc,"请按照格式输入内容",this.HelpInfo),this.SingleTB("UrlRightOpen","侧滑弹出url",a.Doc,this.UrlRightOpen,"请输入url"),this.AddEntity("UrlOpen","模态弹窗",new s,this.UrlOpen,""),this.AddEntity("UrlWinOpen","新窗口弹出url",new s,this.UrlWinOpen,"")})}AfterSave(t,e){if(t==e)throw new Error("Method not implemented.")}BtnClick(t,e,p){if(t==e||t===p)throw new Error("Method not implemented.")}}export{v as GPE_ReadOnlyLink};
