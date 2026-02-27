var G=Object.defineProperty;var h=(n,a,r)=>a in n?G(n,a,{enumerable:!0,configurable:!0,writable:!0,value:r}):n[a]=r;var w=(n,a,r)=>h(n,typeof a!="symbol"?a+"":a,r);var N=(n,a,r)=>new Promise((d,p)=>{var c=e=>{try{i(r.next(e))}catch(t){p(t)}},f=e=>{try{i(r.throw(e))}catch(t){p(t)}},i=e=>e.done?d(e.value):Promise.resolve(e.value).then(c,f);i((r=r.apply(n,a)).next())});import{X as B,W as S,y as u,G as E,k as l,cK as I,as as P,l as y,av as _,r as R}from"./entry/index-D1KiW6Ye-1772173619516.js";import{b as D}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";class O extends B{constructor(){super("GPN_Emp");w(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);w(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.

  `);w(this,"Emp_Help",`
#### 新建人员
- **功能说明**: 创建新的人员账号
- **权限要求**: 仅管理员可以执行此操作
- **操作步骤**:
  1. 输入登录账号（人员编号）
  2. 输入人员名称
  3. 选择分配角色（可选）
  4. 系统会自动创建人员账号并分配到指定部门
- **注意事项**: 
  - 人员账号必须唯一
  - 需要先选择部门
  - 创建成功后会自动跳转到人员管理页面
  - 可以为人员分配多个角色
`);this.PageTitle="新建人员"}Init(){return N(this,null,function*(){if(S.IsAdmin==!1){D.error("err@您好:"+S.Name+",非管理员用户不能查看.");return}this.AddGroup("A","选择方式"),this.TextBox2_NameNo("Emp","新建人员",this.Emp_Help,"","登录账号","人员名称",""),this.SelectItemsByGroupList("Emp.Station","分配角色","",!0,u.srcStationTypes,u.srcStations),this.SelectItemsByTreeEns("Imp","导入其他部门人员",this.Imp,!0,u.srcDeptLazily,"0",u.srcEmpLazily,"@No=账号@Name=名称@Tel=电话",!0,u.srcEmpSearchKey,!0),this.AddGroup("B","批量导入")})}GenerSorts(){return N(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,d,p,c,f){return N(this,null,function*(){const i=this.RequestVal("DeptNo");if(i=="")return new E(l.Error,"未获取到部门编号，请选择部门后重试.");const e=new I(i);if((yield e.RetrieveFromDBSources())==0)return new E(l.Error,"部门编号["+i+"]错误或不存在.");if(r==="Emp"){const t=c,m=p,s=new P(t);if(S.CCBPMRunModel==y.SAAS&&(s.UserID=t,s.OrgNo=e.OrgNo,s.No=e.OrgNo+"_"+t),S.CCBPMRunModel==y.GroupInc&&(s.OrgNo=e.OrgNo),(yield s.IsExits())==!0)return new E(l.Error,"人员编号["+t+"],已经存在.");s.FK_Dept=i,s.Name=m,yield s.Insert();const o=new _;o.MyPK=e.No+"_"+s.No,(yield o.RetrieveFromDBSources())==0&&(o.FK_Dept=i,o.FK_Emp=t,o.OrgNo=e.OrgNo,o.StationNo=p,o.StationNoT=c,yield o.Insert())}if(r==="Emp.Station"){const t=this.RequestVal("tb2","Emp");if(!p)return new E(l.Error,"分配的角色不能为空.");const m=new _;return m.MyPK=e.No+"_"+t,yield m.RetrieveFromDBSources(),m.StationNo=p,m.StationNoT=c,yield m.Update(),new E(l.GoToUrl,R.UrlEn("TS.Port.Emp",t))}if(r==="Imp"){const t=this.RequestVal("DeptNo");p.split(",").forEach(s=>N(this,null,function*(){const o=new _(t+"_"+s);(yield o.RetrieveFromDBSources())==0&&(o.FK_Dept=t,o.FK_Emp=s,yield o.Insert())}))}})}}export{O as GPN_Emp};
