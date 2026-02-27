var q=Object.defineProperty;var V=(o,r,t)=>r in o?q(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var b=(o,r,t)=>V(o,typeof r!="symbol"?r+"":r,t);var c=(o,r,t)=>new Promise((l,s)=>{var e=a=>{try{n(t.next(a))}catch(i){s(i)}},u=a=>{try{n(t.throw(a))}catch(i){s(i)}},n=a=>a.done?l(a.value):Promise.resolve(a.value).then(e,u);n((t=t.apply(o,r)).next())});import{X as w,y as h,G as p,k as d,bF as N}from"./entry/index-D1KiW6Ye-1772173619516.js";import y from"./Dev2InterfaceCCBill-B4JzTwQZ.js";import{b as A}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";class f extends w{constructor(){super("GPN_BillRecJuggle");b(this,"Dtl_Help",`
#### 修改从表字段
- **功能说明**: 选择要修改的从表
- **操作步骤**:
  1. 选择从表
  2. 选择要修改的行
  3. 选择要修改的字段
  4. 输入修改值和修改原因
- **注意事项**: 
  - 只能选择已存在的从表
  - 修改操作会记录到修改历史中
  - 修改原因必须填写
`);b(this,"Dtl_Attr_Help",`
#### 选择字段
- **功能说明**: 选择要从表中要修改的字段
- **操作说明**: 
  - 从字段列表中选择要修改的字段
  - 选择字段后，输入新的值和修改原因
- **注意事项**: 
  - 只能选择可见的字段
  - 修改值必须符合字段的数据类型
  - 修改原因会记录到修改历史中
`);this.PageTitle="数据篡改"}Init(){return c(this,null,function*(){const t=this.RequestVal("FrmID"),l=this.RequestVal("WorkID");this.AddGroup("A","数据纂改");const s=h.SQLOfGpnBillRecJuggle(l);this.AddTableByOptions({no:"History",name:"修改记录",columns:[{title:"修改人",key:"RecName",width:120},{title:"修改日期",key:"RDT",width:100},{title:"修改信息",key:"Msg",width:240},{title:"修改原因",key:"AtPara",width:240}],helpDocs:"历史修改记录",IsMultiSelect:!1,srcOfList:s});let e=h.srcFrmFields;e=e+"@FrmID="+t,this.SelectItemsByList("Table","修改主表字段","请选择要修改的主表字段",!1,e,!0,!0),this.TextBox2_NameNo("Table.Val","修改值","输入要修改的值",null,"修改原因","修改值","abc");const u=h.SQLOfDtls(t);this.SelectItemsByList("Dtl","修改从表字段",this.Dtl_Help,!1,u,!0,!0),this.AddTableByOptions({no:"Dtl.Table",name:"选择修改行",columns:()=>c(this,null,function*(){return yield f.GenerColumns(this.RequestVal("tb1","Dtl"))}),helpDocs:"选择修改行",IsMultiSelect:!1,srcOfList:()=>c(this,null,function*(){return yield f.GetDtlInfo(this.RequestVal("tb1","Dtl"),t,l)})}),this.SelectItemsByList("Dtl.Table.Attr","选择字段",this.Dtl_Attr_Help,!1,()=>{const n=this.RequestVal("tb1","Dtl");return h.srcFrmFields_M(n)},!0,!0),this.TextBox2_NameNo("Dtl.Table.Attr.Val","修改值","输入要修改的值",null,"修改原因","修改值","abc")})}Save_TextBox_X(t,l,s,e,u){return c(this,null,function*(){const n=this.RequestVal("FrmID"),a=this.RequestVal("WorkID");if(t=="Table.Val")try{const i=this.RequestVal("tb1","Table"),D=this.RequestVal("tb2","Table"),m=yield y.UpdateMainInfo(a,n,i,D,s,e);return new p(d.Message,m+"更新成功")}catch(i){A.error(i)}if(t=="Dtl.Table.Attr.Val"){const i=this.RequestVal("tb1","Dtl"),D=this.RequestVal("tb2","Dtl"),m=this.RequestVal("tb1","Dtl.Table"),I=this.RequestVal("tb1","Dtl.Table.Attr"),R=this.RequestVal("tb2","Dtl.Table.Attr"),T=yield y.UpdateDtlInfo(i,D,m,I,R,s,a,e);return new p(d.Message,T+"更新成功")}})}static GenerColumns(t){return c(this,null,function*(){const l=[],s=new N;return yield s.Retrieve("FK_MapData",t,"UIVisible",1),l.push({title:"序号",key:"No",width:50,render:(e,u)=>`${u+1}`}),s.forEach(e=>{l.push({title:e.Name,key:e.KeyOfEn,width:e.UIWidth})}),l})}static GetDtlInfo(t,l,s){return c(this,null,function*(){return yield y.GetDtlInfo(s,l,t)})}GenerSorts(t){return Promise.resolve([])}}export{f as GPN_BillRecJuggle};
