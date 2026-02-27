var u=Object.defineProperty;var K=(s,r,t)=>r in s?u(s,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[r]=t;var T=(s,r,t)=>K(s,typeof r!="symbol"?r+"":r,t);var o=(s,r,t)=>new Promise((y,i)=>{var w=e=>{try{n(t.next(e))}catch(a){i(a)}},S=e=>{try{n(t.throw(e))}catch(a){i(a)}},n=e=>e.done?y(e.value):Promise.resolve(e.value).then(w,S);n((t=t.apply(s,r)).next())});import{X as f,bj as c,cV as _,G as p,k as l,y as d,p as D}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class R extends f{constructor(){super("GPN_String2SFSSQL");T(this,"Dict_Help",`
#### 选择数据源
- **功能说明**: 从数据源列表中选择一个数据源，将当前字段转换为该数据源的下拉框
- **操作步骤**:
  1. 从数据源列表中选择一个数据源
  2. 系统会自动创建影子字段（字段名+T）
  3. 字段会显示为下拉框，选项来自选择的数据源
- **注意事项**: 
  - 只能转换字符串类型的字段
  - 系统会自动创建影子字段用于存储显示名称
  - 如果影子字段不存在，系统会提示是否创建
  - 系统字段不能进行此操作
`);this.PageTitle="转成数据源字段"}Init(){return o(this,null,function*(){const t=new c(this.RequestVal("PKVal"));if(yield t.Retrieve(),t.HisEditType==_.UnDel)return new p(l.Error,"系统字段不能设置。");this.AddGroup("A","转成数据源字段"),this.SelectItemsByList("Dict","选择数据源",this.Dict_Help,!1,d.srcSFTable)})}GenerSorts(){return o(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,y,i,w,S){return o(this,null,function*(){try{const n=this.RequestVal("PKVal"),e=new c(n);yield e.Retrieve();const a=new c(e.FK_MapData+"_"+e.KeyOfEn+"T");if((yield a.RetrieveFromDBSources())==0){if(window.confirm("没有外部数据源的隐藏影子字段,您确定要,名字为["+e.KeyOfEn+"T]的字段.")==!1)return new p(l.Error,"没有影子字段,创建失败.");a.FK_MapData=e.FK_MapData,a.MyDataType=D.AppString,a.MyPK=e.FK_MapData+"_"+e.KeyOfEn+"T",a.KeyOfEn=e.KeyOfEn+"T",a.UIVisible=0,yield a.Insert()}else a.UIVisible=0,yield a.Update();e.UIContralType=1,e.UIBindKey=i,yield e.Update()}catch(n){return new p(l.Error,n.toString())}return new p(l.CloseAndReload)})}}export{R as GPN_String2SFSSQL};
