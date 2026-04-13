import{GM as e,XN as t,bF as n,cP as r,dP as i,db as a,rF as o}from"./mobile-app-CtoiDAbU.js";import{n as s,r as c}from"./RptSearchFKEnum-CzYNtgRz.js";var l=class extends a{BeforeSave(e,t){}constructor(){super(`GPE_RptSearchKey`),this.PageTitle=`关键字查询`}Init(){this.KeyOfEn=`KeySearch`,this.entity=new u,this.Btns=[{pageNo:`KeyWords`,list:[`增加字段`]}],this.AddGroup(`A`,`关键字查询`),this.Blank(`None`,`不启用`,this.Desc0),this.Blank(`Like`,`关键字查询`,this.Desc1),this.Blank(`KeyWords`,`特定关键字查询`,this.Desc2)}AfterSave(e,t){if(e==t)return null}BtnClick(t,n,r){if(r==`增加字段`){let t=e.UrlDtlSearch(``,`TS.RptPage.RptSearchKey`,`FK_MapData`,this.RefPKVal,``,``,``,!1,`&UIVisible=1`);return new i(o.OpenUrlByDrawer75,t)}}Desc0=`
  #### 不启用关键字查询
  - 禁用关键字查询功能，实体列表页面将隐藏关键字搜索框。
  - 适用于不需要快速搜索功能的场景。
  #### 效果图
  - ![输入图片说明](./resource/CCBill/SearchCond/SearchKeyOff.png "屏幕截图.png")  
  `;Desc1=`
  #### 关键字查询
  - 启用关键字查询功能，用户可以在搜索框输入关键词进行快速搜索。
  - **搜索范围**：自动对所有显示列执行模糊匹配（LIKE查询）。
  - **自动排除**：系统会自动排除外键字段、枚举类型字段及数值型字段，仅对文本类型字段进行搜索。
  - **搜索提示**：搜索框默认提示文本为"请输入关键字…"。
  #### 使用示例
  - 用户在搜索框输入"张三"，系统会在所有文本字段中搜索包含"张三"的记录。
  - 用户在搜索框输入"2024"，系统会在所有文本字段中搜索包含"2024"的记录（数值字段不参与搜索）。
  #### 效果图
  - ![输入图片说明](./resource/CCBill/SearchCond/SearchKey.png "屏幕截图.png")  
  `;Desc2=`
  #### 特定关键字查询
  - 仅对指定的字段执行关键字查询，提供更精确的搜索控制。
  - **字段选择**：勾选一个或多个文本类型字段作为查询条件。
  - **模糊搜索**：在搜索框输入内容后，系统仅对选中的字段执行模糊匹配（LIKE查询）。
  #### 使用场景
  - 当只需要在特定字段中搜索时使用，如：仅在"姓名"和"电话"字段中搜索。
  - 可以提高搜索效率，避免在不相关字段中搜索。
  #### 配置步骤
  1. 选择"特定关键字查询"选项
  2. 勾选需要参与搜索的字段（可多选）
  3. 保存配置
  #### 配置图
  ![输入图片说明](./resource/CCFast/Windows/Admin/Img/RptSearchKey001.png "屏幕截图.png")  
  #### 效果图
  ![输入图片说明](./resource/CCFast/Windows/Admin/Img/RptSearchKey002.png "屏幕截图.png")  
  `},u=class extends t{constructor(e){super(`TS.CCFast.Windows.RptPage`),e&&(this.No=e)}get HisUAC(){let e=new n;return e.IsDelete=!1,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){let e=new r(`GPM_RptPage`,`报表页面`);return e.AddTBStringPK(`No`,null,`编号`,!0,!0,1,40,200),e.AddTBString(`Name`,null,`报表名称`,!0,!1,0,300,20,!0),e.AddDDLStringEnum(`RptModel`,`RptWhite`,`报表类型`,`@RptWhite=通用报表@FlowRptWhite=流程报表@BillRptWhite=单据报表@EnRptWhite=实体报表@EntityRptWhite=高代码报表`,!1),e.AddTBString(`FlowNo`,null,`流程编号`,!1,!1,0,300,20,!0),e.AddTBString(`FlowName`,null,`流程名称`,!1,!1,0,300,20,!0),e.AddTBString(`FrmID`,null,`表单编号`,!1,!1,0,300,20,!0),e.AddTBString(`FrmName`,null,`表单名称`,!1,!1,0,300,20,!0),e.AddTBString(`DTLab`,null,`日期标签`,!1,!1,0,100,20),e.AddTBString(`Search`,null,`日期查询条件`,!1,!1,0,20,20),e.AddTBString(`KeySearch`,null,`关键字查询条件`,!1,!1,0,20,20),e.AddTBString(`KeyWords`,null,`指定文本字段查询`,!1,!1,0,200,30),e.AddBoolean(`IsShowSearchCond`,!1,`是否启用查询条件`,!0,!0),e.AddGroupMethod(`查询条件`),e.AddRM_GPE(new l,`icon-calendar`),e.AddRM_DtlSearch(`外键枚举查询条件`,new c,s.FrmID,``,``,``,`icon-drop`,!0),e.AddRM_EnOnly(`日期/关键字查询`,`TS.CCFast.Windows.RptDTSearch`,`@No`),this._enMap=e,this._enMap}async beforeInsert(){return Promise.resolve(!0)}beforeUpdateInsertAction(){return(this.DTLab==``||this.DTLab==null)&&(this.Search==`None`&&(this.DTLab=``),this.Search==`NY`&&(this.DTLab=`按年月查询`),this.Search==`ND`&&(this.DTLab=`按年度查询`),this.Search==`RQ`&&(this.DTLab=`按日期查询`),this.Search==`NDFromTo`&&(this.DTLab=`按年度查询`),this.Search==`NYFromTo`&&(this.DTLab=`按年月查询`),this.Search==`RQFromTo`&&(this.DTLab=`按日期查询`)),Promise.resolve(!0)}};export{l as n,u as t};