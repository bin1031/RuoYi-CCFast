var m=Object.defineProperty;var y=(r,s,a)=>s in r?m(r,s,{enumerable:!0,configurable:!0,writable:!0,value:a}):r[s]=a;var p=(r,s,a)=>y(r,typeof s!="symbol"?s+"":s,a);var d=(r,s,a)=>new Promise((o,t)=>{var e=i=>{try{c(a.next(i))}catch(l){t(l)}},n=i=>{try{c(a.throw(i))}catch(l){t(l)}},c=i=>i.done?o(i.value):Promise.resolve(i.value).then(e,n);c((a=a.apply(r,s)).next())});import{M as C}from"./MapExt-BqYiDMSK.js";import{TBCascader as f}from"./TBCascader-BdSkO73S.js";import{PageBaseGroupEdit as h}from"./PageBaseGroupEdit-XA5NiGIs.js";import{bj as u,r as P,G as D,k as E}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./Help-D0bDMZWg.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class I extends h{constructor(){super("GPE_Cascader");p(this,"Desc0",`
  #### 不启用级联选择器
  - 不使用级联选择器功能，字段按普通方式处理。
  - 适用于不需要级联关系的场景。
  `);p(this,"DescCascader",`
  #### 启用3级级联选择器
  - 用于解决三级级联的关系选择，例如：省份、城市、区县。
  - 支持级联模式，选择上级后自动加载下级选项。
  #### 数据存储说明
  - **主字段**（如：abc）：存储编号，格式为：37-29-23（用"-"分隔）
  - **影子字段**（如：abcT）：存储名称，格式为：山东省-菏泽市-定陶区（用"-"分隔）
  - **影子字段**是隐藏字段，由系统自动创建，用于显示和查询
  #### 使用场景
  - 省市区三级联动：省份 → 城市 → 区县
  - 组织架构三级联动：公司 → 部门 → 科室
  - 分类三级联动：一级分类 → 二级分类 → 三级分类
  #### 配置步骤
  1. 选择"启用3级级联"
  2. 配置各级数据源（可通过"填充"按钮配置）
  3. 设置级联关系
  4. 保存配置
  #### 效果图
  - ![级联选择器效果图](./resource/WF/CCForm/Cascader.png "级联选择器")
  #### 注意事项
  - 启用后会自动创建影子字段（T字段），用于存储名称
  - 影子字段是隐藏字段，不可编辑
  - 主字段存储编号，影子字段存储名称，两者用"-"分隔
  `);this.PageTitle="级联选择器"}Init(){return d(this,null,function*(){this.entity=new C,this.KeyOfEn="DoWay",yield this.entity.InitDataForMapAttr("Cascader",this.GetRequestVal("PKVal"),"None"),this.AddGroup("A","级联选择器"),this.Blank("None","不启用",this.Desc0),this.AddEntity("Cascader3","启用3级级联",new f,this.DescCascader),this.Btns=[{pageNo:"Cascader3",list:["填充"]}]})}AfterSave(a,o){return d(this,null,function*(){if(a!="None"){let t=this.GetRequestVal("PKVal");t.endsWith("_Cascader")&&(t=t.replace("_Cascader",""));const e=new u,n=t;e.setPKVal(t+"T"),(yield e.RetrieveFromDBSources())==0&&(e.setPKVal(n),yield e.RetrieveFromDBSources(),e.MyPK=e.MyPK+"T",e.KeyOfEn=e.KeyOfEn+"T",e.Name=e.Name+"T",e.UIVisible=!1,e.UIIsEnable=!1,yield e.Insert())}})}BtnClick(a,o,t){var e;if(t==="落值填充"||t==="填充"){const n=P.UrlEn("TS.MapExt.FullData",(e=this.entity)==null?void 0:e.MyPK);return new D(E.OpenUrlByDrawer75,n)}}}export{I as GPE_Cascader};
