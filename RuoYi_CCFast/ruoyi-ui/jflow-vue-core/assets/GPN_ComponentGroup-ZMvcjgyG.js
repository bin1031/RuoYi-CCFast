var T=Object.defineProperty;var c=(o,s,t)=>s in o?T(o,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[s]=t;var E=(o,s,t)=>c(o,typeof s!="symbol"?s+"":s,t);var a=(o,s,t)=>new Promise((m,n)=>{var _=r=>{try{p(t.next(r))}catch(e){n(e)}},i=r=>{try{p(t.throw(r))}catch(e){n(e)}},p=r=>r.done?m(r.value):Promise.resolve(r.value).then(_,i);p((t=t.apply(o,s)).next())});import{X as I,bj as N,G as u,k as D}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class l extends I{constructor(){super("GPN_ComponentGroup");E(this,"Pop_TreeEns_Dept2Emp",`
#### 左树右表模式的人员选择器
- **功能说明**: 创建一个左树右表模式的人员选择组件
- **组件特点**: 
  - 左侧显示部门树形结构
  - 右侧显示选中部门的人员列表
  - 支持从部门树中选择部门，然后从人员列表中选择人员
- **使用场景**: 
  - 需要按部门选择人员的场景
  - 适用于需要明确人员所属部门的场景
- **数据存储**: 
  - 组件配置数据存储在Sys_MapExt的扩展属性里
  - 选择的人员数据存储在表单字段中
- **注意事项**: 
  - 需要配置部门数据源和人员数据源
  - 支持单选和多选模式
`);this.PageTitle="新建分组自定义组件"}Init(){this.AddGroup("A","报表"),this.TextBox2_NameNo("Pop_TreeEns_Dept2Emp","柱状图",this.Pop_TreeEns_Dept2Emp,"Str","字段ID","字段名称","选择人员"),this.AddIcon("icon-user","Pop_TreeEns_Dept2Emp"),this.TextBox2_NameNo("Pop_TreeEns_Dept232E1mp","饼状图",this.Pop_TreeEns_Dept2Emp,"Str","字段ID","字段名称","选择人员"),this.AddIcon("icon-user","Pop_TreeEns_Dept2Emp"),this.TextBox2_NameNo("Pop_TreeEns_Dept322E1mp","2维报表",this.Pop_TreeEns_Dept2Emp,"Str","字段ID","字段名称","选择人员"),this.AddIcon("icon-user","Pop_TreeEns_Dept2Emp")}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,m,n,_,i){return a(this,null,function*(){if(t==="TreeEns_Dept2Emp"){const p=this.RequestVal("FrmID"),r=this.RequestVal("GroupField"),e=new N;if(e.GroupID=r,e.FK_MapData=p,e.MyPK=p+"_"+_,yield e.IsExits())return new u(D.Message,"附件ID已经存在");e.KeyOfEn=_,e.Name=n,yield e.Insert();const P="/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrEnum&PKVal="+e.MyPK;return new u(D.GoToUrl,P)}})}}export{l as GPN_ComponentGroup};
