var b=Object.defineProperty;var N=(c,i,t)=>i in c?b(c,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):c[i]=t;var h=(c,i,t)=>N(c,typeof i!="symbol"?i+"":i,t);var m=(c,i,t)=>new Promise((s,a)=>{var e=l=>{try{r(t.next(l))}catch(d){a(d)}},o=l=>{try{r(t.throw(l))}catch(d){a(d)}},r=l=>l.done?s(l.value):Promise.resolve(l.value).then(e,o);r((t=t.apply(c,i)).next())});import{X as _,y as D,G as I,k as f,bF as R,H as u}from"./entry/index-D1KiW6Ye-1772173619516.js";import{G as A}from"./GenerWorkFlowExt-CpGZwkxK.js";import{N as T}from"./BtnLab-B_NsLuN3.js";import V from"./Ath-DfuumF-_.js";import{b as F}from"./antd-CUTIsBG-.js";import{W as k}from"./vue-B_nnECRD.js";import"./EntityWorkID-DGuZMe1a.js";import"./FlowSort-CJhokLb4.js";import"./FlowAdm-0c_vLlVP.js";import"./EntityNodeID-BY6_fOZc.js";import"./full.esm-BnJuKLan.js";import"./sortable.esm-DkpI7M84.js";import"./Dev2InterfaceAth-Bfrtf17F.js";import"./FrmAttachment-BZKq_RtW.js";import"./FrmAttachmentDB-CcyLrv4v.js";import"./index-D65S56Yk.js";import"./download-BqABmCsN.js";import"./base64Conver-t-3tszFb.js";import"./AudioComponent-BT_ziqMJ.js";import"./naive-D-dy-1vC.js";class p extends _{constructor(){super("GPN_FlowDataRecJuggle");h(this,"Dtl_Help",`
#### 修改从表字段
- **功能说明**: 选择要修改的从表
- **操作步骤**:
  1. 从从表列表中选择一个从表
  2. 选择要修改的数据行
  3. 选择要修改的字段
  4. 输入修改值和修改原因
- **注意事项**: 
  - 只能修改已存在的从表数据
  - 修改操作会记录在历史记录中
  - 修改原因必须填写
`);h(this,"Dtl_Table_Attr_Help",`
#### 选择字段
- **功能说明**: 从从表字段列表中选择要修改的字段
- **操作说明**: 
  - 系统会列出从表的所有可修改字段
  - 选择字段后输入修改值
  - 修改值必须符合字段类型要求
- **注意事项**: 
  - 只能选择可修改的字段
  - 系统字段不能修改
  - 修改值必须符合字段的数据类型
`);h(this,"Ath_Help",`
#### 修改上传附件
- **功能说明**: 选择要修改的附件
- **操作步骤**:
  1. 从附件列表中选择一个附件
  2. 可以查看、删除或替换附件
  3. 修改操作会记录在历史记录中
- **注意事项**: 
  - 只能修改已存在的附件
  - 删除附件操作不可恢复
  - 替换附件会保留原附件的记录
`);this.PageTitle="数据篡改"}Init(){return m(this,null,function*(){const t=new A;t.WorkID=this.PKVal,yield t.Retrieve();const s=new T;s.NodeID=t.FK_Node,yield s.Retrieve();const a=s.NodeFrmID||"ND"+parseInt(t.FK_Flow)+"Rpt";this.AddGroup("A","数据纂改"),this.AddTableByOptions({no:"History",name:"修改记录",columns:[{title:"修改人",key:"EmpFromT",width:120},{title:"修改日期",key:"RDT",width:100},{title:"修改信息",key:"Msg",width:240},{title:"修改原因",key:"NodeData",width:240}],helpDocs:"历史修改记录",IsMultiSelect:!1,srcOfList:D.SQLOfDataRecHistory(parseInt(t.FK_Flow),this.PKVal)});let e=D.srcFrmFields;e=e+"@FrmID="+a,this.SelectItemsByList("Table","修改主表字段","请选择要修改的主表字段",!1,e,!0,!0),this.TextBox2_NameNo("Table.Val","修改值","输入要修改的值",null,"修改原因","修改值","abc"),this.SelectItemsByList("Dtl","修改从表字段",this.Dtl_Help,!1,D.SQLOfDtls(a),!0,!0),this.AddTableByOptions({no:"Dtl.Table",name:"选择修改行",columns:()=>m(this,null,function*(){return yield p.GenerColumns(this.RequestVal("tb1","Dtl"))}),helpDocs:"选择修改行",IsMultiSelect:!1,srcOfList:()=>m(this,null,function*(){return yield p.GetDtlInfo(this.RequestVal("tb1","Dtl"),this.PKVal)})}),this.SelectItemsByList("Dtl.Table.Attr","选择字段",this.Dtl_Table_Attr_Help,!1,()=>{const o=this.RequestVal("tb1","Dtl");return D.srcFrmFields+"@FrmID="+o},!0,!0),this.TextBox2_NameNo("Dtl.Table.Attr.Val","修改值","输入要修改的值","","修改原因","修改值",""),this.SelectItemsByList("Ath","修改上传附件",this.Ath_Help,!1,D.SQLOfFullAth(a),!0,!0),this.SelfComponent("Ath.Table","附件列表",k(V),{},()=>({FrmID:a,PKValue:t.WorkID,WorkID:t.WorkID,FK_Node:t.FK_Node,FK_Flow:t.FK_Flow,FK_FrmAttachment:a+"_"+this.RequestVal("tb1","Ath")}))})}Save_TextBox_X(t,s,a,e,o){return m(this,null,function*(){const r=this.PKVal;if(t=="Table.Val")try{const l=this.RequestVal("tb1","Table"),d=this.RequestVal("tb2","Table"),n=yield p.UpdateMainInfo(r,l,d,a,e);return new I(f.Message,n+"更新成功")}catch(l){F.error(l)}if(t=="Dtl.Table.Attr.Val"){const l=this.RequestVal("tb1","Dtl"),d=this.RequestVal("tb2","Dtl"),n=this.RequestVal("tb1","Dtl.Table"),w=this.RequestVal("tb1","Dtl.Table.Attr"),y=this.RequestVal("tb2","Dtl.Table.Attr"),P=yield p.UpdateDtlInfo(l,d,n,w,y,a,r,e);return new I(f.Message,P+"更新成功")}})}static GenerColumns(t){return m(this,null,function*(){const s=[],a=new R;return yield a.Retrieve("FK_MapData",t,"UIVisible",1),s.push({title:"序号",key:"No",width:50,render:(e,o)=>`${o+1}`}),a.forEach(e=>{s.push({title:e.Name,key:e.KeyOfEn,width:e.UIWidth})}),s})}static GetDtlInfo(t,s){return m(this,null,function*(){var a;try{const e=new A;e.WorkID=s,yield e.Retrieve();const o=new u("BP.WF.HttpHandler.WF_CCForm");o.AddPara("WorkID",s),o.AddPara("PWorkID",e.PWorkID),o.AddPara("FID",e.PFID),o.AddPara("FrmID",t),o.AddPara("NodeID",e.FK_Node);const r=yield o.DoMethodReturnJson("Dtl_DataOfPage");return JSON.stringify((a=r==null?void 0:r.DT)!=null?a:[])}catch(e){F.error(e)}return JSON.stringify([])})}static UpdateMainInfo(t,s,a,e,o){return m(this,null,function*(){const r=new u("BP.WF.HttpHandler.WF_WorkOpt");return r.AddPara("WorkID",t),r.AddPara("KeyOfEn",s),r.AddPara("Name",a),r.AddPara("Val",encodeURIComponent(e)),r.AddPara("Msg",o),yield r.DoMethodReturnString("FlowData_UpdateMainInfo")})}static UpdateDtlInfo(t,s,a,e,o,r,l,d){return m(this,null,function*(){const n=new u("BP.WF.HttpHandler.WF_WorkOpt");return n.AddPara("DtlNo",t),n.AddPara("DtlName",s),n.AddPara("OID",a),n.AddPara("RefPK",l),n.AddPara("KeyOfEn",e),n.AddPara("Name",o),n.AddPara("Val",encodeURIComponent(r)),n.AddPara("Msg",d),yield n.DoMethodReturnString("FlowData_UpdateDtlInfo")})}GenerSorts(t){return Promise.resolve([])}}export{p as GPN_FlowDataRecJuggle};
