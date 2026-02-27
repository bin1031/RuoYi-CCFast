var d=(s,e,t)=>new Promise((o,n)=>{var l=r=>{try{a(t.next(r))}catch(E){n(E)}},i=r=>{try{a(t.throw(r))}catch(E){n(E)}},a=r=>r.done?o(r.value):Promise.resolve(r.value).then(l,i);a((t=t.apply(s,e)).next())});import{E as S,U as p,h as B,r as N,k as c,B as D,m as T}from"./entry/index-D1KiW6Ye-1772173619516.js";import{MapDataAttr as u}from"./MapData-LaKCjg3t.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./EnumLab-CsLi93T0.js";class m extends S{constructor(e){super("TS.CCBill.TreeEnsDBView"),e&&(this.No=e)}get HisUAC(){const e=new p;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!0,e}get EnMap(){const e=new B("Sys_MapData","左树右表视图");e.CodeStruct="4",e.AddTBStringPK(u.No,null,"编号",!0,!0,1,190,20),e.AddTBString(u.Name,null,"名称",!0,!1,0,200,20),e.AddTBString(u.PTable,null,"视图名称",!1,!1,0,500,20);const t="\n#### 帮助：左侧树列表数据源参数说明\n- **数据源要求**：\n  - 必须能够返回 JSON 格式的数据。\n  - 数据源应包含以下三个约定的列：`No`（编号）、`Name`（名称）、`ParentNo`（父级编号）。\n##### 使用示例\n- **SQL 示例**：\n  ```sql\n  SELECT No, Name, ParentNo FROM Port_Dept\n  ```\n    ",o=N.UrlGPEExt("GPE_GenerDBSrcSearch","@No","&MarkID=TreeEnsDBView.Tree");e.AddLink("ExpList","设置-树数据源",o,!1,c.OpenUrlByDrawer50,t,"icon-settings");const n=`
#### 帮助：实体数据源参数说明
- **选择左边的树返回的详细信息列表数据源**：
  - \`@Key\` 是关键字，代表选择的树节点编号。
##### 使用示例
- **SQL 示例**：
  \`\`\`sql
  SELECT No, Name, Tel, Email FROM Port_Emp WHERE FK_Dept = '@Key'
  \`\`\`
    `,l=N.UrlGPEExt("GPE_GenerDBSrcSearch","@No","&MarkID=TreeEnsDBView.Dtl");e.AddLink("ExpEn","设置-实体数据源",l,!1,c.OpenUrlByDrawer50,n,"icon-settings");const i=`
#### 帮助：搜索数据源参数说明
- **描述**：通过点击查询按钮执行搜索操作，返回相应的数据源。
- **@Key 参数说明**：
  - 描述：这是搜索的关键字。
  - 示例：输入关键字后，系统将基于该关键字进行搜索。
##### 使用示例
- **SQL 示例**：
  \`\`\`sql
  SELECT No, Name FROM Port_Emp WHERE No LIKE '%@Key%' OR Name LIKE '%@Key%'
  \`\`\`
    `,a=N.UrlGPEExt("GPE_GenerDBSrcSearch","@No","&MarkID=TreeEnsDBView.Search");return e.AddLink("Tag0","设置-查询数据源",a,!1,c.OpenUrlByDrawer50,i,"icon-settings"),e.AddTBString("Note",null,"实体列对应的中文名字",!0,!1,0,200,200,!0),e.SetHelperAlert("Note","格式: No=编号,Name=名称,Email=邮件,Tel=电话"),e.AddTBString("RootNo",null,"根节点",!0,!1,0,20,20),e.AddBoolean("IsLazy",!1,"是否懒加载",!0,!0,!0),e.ParaFields=",Note,IsLazy,RootNo,",e.AddTBAtParas(4e3),this._enMap=e,this._enMap}DTSField(){return d(this,null,function*(){const e=new D("BP.CCBill.SearchBillView");return e.setPK(this.No),yield e.Retrieve(),"执行成功:"+(yield e.DoMethodReturnString("CheckGLGenerList"))})}}class G extends T{get GetNewEntity(){return new m}constructor(){super()}}export{m as TreeEnsDBView,G as TreeEnsDBViews};
