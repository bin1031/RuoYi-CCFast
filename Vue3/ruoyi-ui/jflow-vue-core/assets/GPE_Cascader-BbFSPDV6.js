var d=Object.defineProperty;var h=(r,t,a)=>t in r?d(r,t,{enumerable:!0,configurable:!0,writable:!0,value:a}):r[t]=a;var m=(r,t,a)=>(h(r,typeof t!="symbol"?t+"":t,a),a);var l=(r,t,a)=>new Promise((o,s)=>{var e=i=>{try{c(a.next(i))}catch(p){s(p)}},n=i=>{try{c(a.throw(i))}catch(p){s(p)}},c=i=>i.done?o(i.value):Promise.resolve(i.value).then(e,n);c((a=a.apply(r,t)).next())});import{aU as f,ax as y}from"./entry/index-BMprQAxk-1716860382361.js";import{TBCascader as C}from"./TBCascader-CX45WfKG.js";import{PageBaseGroupEdit as E}from"./PageBaseGroupEdit-2OXnnMC6.js";import"./vue-BELWaG5H.js";import"./antd-Bp9C0Vyj.js";import"./Help-B-ydULcp.js";class D extends E{constructor(){super("GPE_Cascader");m(this,"Desc0",` 
  #### 帮助
  - 用于解决三级级联的关系选择,比如：省份、城市、区县
  - 也可以采用级联的模式.
  - 系统的存储类似于pop的有两个字段，一个字段abc, 影子字段abcT。
  - 字段：abc存储的是编号，格式为: 37-29-23 
  - 字段: abcT存储的是名称，格式为: 山东省-菏泽市-定陶区.  这个字段是隐藏字段,由系统自动增加上的.
  #### 效果图
  - ![级联选择器:效果图.](/resource/WF/CCForm/Cascader.png "级联选择器")
   `);this.PageTitle="级联选择器"}Init(){return l(this,null,function*(){this.entity=new f,this.KeyOfEn="DoWay",yield this.entity.InitDataForMapAttr("Cascader",this.GetRequestVal("PKVal"),"None"),this.AddGroup("A","字段格式"),this.Blank("None","不启用",this.Desc0),this.AddEntity("Cascader3","启用3级级联",new C,this.Desc0)})}AfterSave(a,o){return l(this,null,function*(){if(a!="None"){let s=this.GetRequestVal("PKVal");s.endsWith("_Cascader")&&(s=s.replace("_Cascader",""));const e=new y,n=s;e.setPKVal(s+"T"),(yield e.RetrieveFromDBSources())==0&&(e.setPKVal(n),yield e.RetrieveFromDBSources(),e.MyPK=e.MyPK+"T",e.KeyOfEn=e.KeyOfEn+"T",e.Name=e.Name+"T",e.UIVisible=!1,e.UIIsEnable=!1,yield e.Insert())}if(a==o)throw new Error("Method not implemented.")})}BtnClick(a,o,s){}}export{D as GPE_Cascader};
