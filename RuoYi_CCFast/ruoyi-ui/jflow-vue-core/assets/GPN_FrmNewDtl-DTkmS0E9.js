import{Aa as e,VN as t,ZP as n,dP as r,fP as i,oB as a,rF as o}from"./mobile-app-CtoiDAbU.js";import{FrmNodeFields as s}from"./FrmNodeField-y48zRLjP.js";import{FrmNodeCtrlSln as c}from"./FrmNodeCtrlSln-DH7q2F37.js";var l=class extends i{constructor(){super(`GPN_FrmNewDtl`),this.ForEntityClassID=`TS.AttrNode.MapDtlSln`,this.PageTitle=`从表权限`}async Init(){this.AddGroup(`A`,`从表权限`);let e=new c;e.setPKVal(this.RefPKVal),await e.Retrieve();let t=e.FK_Frm;this.SelectItemsByList(`Dtl`,`影响的从表`,this.DescDtl,!0,n.SQLOfNewDtlSQL(t),!0,!0,e.SelectedDtls)}async GenerSorts(){return Promise.resolve(JSON.stringify([]))}async Save_TextBox_X(n,i,l,u,d){let f=new c;f.setPKVal(this.RefPKVal),await f.Retrieve(),f.SelectedDtls=l,await f.Update();let p=f.FK_Frm;await new s().Retrieve(e.FK_Node,f.FK_Node,`FK_MapData`,p);let m=l.split(`,`);for(let e=0;e<m.length;e++){let n=m[e],r=n+`_`+f.FK_Node,i=new t(`BP.WF.Template.Frm.MapDtlExt`);i.setPK(r),await i.RetrieveFromDBSources()==0?(i.setPK(n),await i.RetrieveFromDBSources(),i.setPK(r),i.FK_Node=f.FK_Node,i.FK_MapData=f.FK_Frm,i.No=r,i.setPara(`EnName`,`TS.Frm.MapDtlExt`),await i.Insert(),await i.DoMethodReturnString(`InitAttrsOfSelf`)):(i.FK_MapData=f.FK_Frm,i.setPara(`EnName`,`TS.Frm.MapDtlExt`),await i.Update())}return a.info(`设置成功,请关闭或者设置其他元素,进行编辑.`),new r(o.CloseAndReload)}DescAttrs=`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`;DescDtl=`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`;DescAth=`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`};export{l as GPN_FrmNewDtl};