import{Sj as e,aM as t,kA as n,xj as r}from"./mobile-app-B7PGQM-Z.js";var i=class extends e{constructor(){super(`GPN_ComponentGroup`),this.PageTitle=`新建分组自定义组件`}Init(){this.AddGroup(`A`,`报表`),this.TextBox2_NameNo(`Pop_TreeEns_Dept2Emp`,`柱状图`,this.Pop_TreeEns_Dept2Emp,`Str`,`字段ID`,`字段名称`,`选择人员`),this.AddIcon(`icon-user`,`Pop_TreeEns_Dept2Emp`),this.TextBox2_NameNo(`Pop_TreeEns_Dept232E1mp`,`饼状图`,this.Pop_TreeEns_Dept2Emp,`Str`,`字段ID`,`字段名称`,`选择人员`),this.AddIcon(`icon-user`,`Pop_TreeEns_Dept2Emp`),this.TextBox2_NameNo(`Pop_TreeEns_Dept322E1mp`,`2维报表`,this.Pop_TreeEns_Dept2Emp,`Str`,`字段ID`,`字段名称`,`选择人员`),this.AddIcon(`icon-user`,`Pop_TreeEns_Dept2Emp`)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(e,i,a,o,s){if(e===`TreeEns_Dept2Emp`){let e=this.RequestVal(`FrmID`),i=this.RequestVal(`GroupField`),s=new n;if(s.GroupID=i,s.FK_MapData=e,s.MyPK=e+`_`+o,await s.IsExits())return new r(t.Message,`附件ID已经存在`);s.KeyOfEn=o,s.Name=a,await s.Insert();let c=`/@/WF/Comm/En.vue?EnName=TS.FrmUI.MapAttrEnum&PKVal=`+s.MyPK;return new r(t.GoToUrl,c)}}Pop_TreeEns_Dept2Emp=`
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
`};export{i as GPN_ComponentGroup};