import{Sj as e,aM as t,ba as n,nM as r,nR as i,rj as a,xj as o}from"./mobile-app-B7PGQM-Z.js";import"./FrmAttachmentSln-CPiyYRud.js";import{FrmNodeFields as s}from"./FrmNodeField-CiHbeOK7.js";import"./MapDtlSln-BO0HI0Cv.js";import{FrmNodeCtrlSln as c}from"./FrmNodeCtrlSln-CtoLywUT.js";var l=class extends e{constructor(){super(`GPN_FrmNewDtl`),this.ForEntityClassID=`TS.AttrNode.MapDtlSln`,this.PageTitle=`从表权限`}async Init(){this.AddGroup(`A`,`从表权限`);let e=new c;e.setPKVal(this.RefPKVal),await e.Retrieve();let t=e.FK_Frm;this.SelectItemsByList(`Dtl`,`影响的从表`,this.DescDtl,!0,r.SQLOfNewDtlSQL(t),!0,!0,e.SelectedDtls)}async GenerSorts(){return Promise.resolve(JSON.stringify([]))}async Save_TextBox_X(e,r,l,u,d){let f=new c;f.setPKVal(this.RefPKVal),await f.Retrieve(),f.SelectedDtls=l,await f.Update();let p=f.FK_Frm;await new s().Retrieve(n.FK_Node,f.FK_Node,`FK_MapData`,p);let m=l.split(`,`);for(let e=0;e<m.length;e++){let t=m[e],n=t+`_`+f.FK_Node,r=new a(`BP.WF.Template.Frm.MapDtlExt`);r.setPK(n),await r.RetrieveFromDBSources()==0?(r.setPK(t),await r.RetrieveFromDBSources(),r.setPK(n),r.FK_Node=f.FK_Node,r.FK_MapData=f.FK_Frm,r.No=n,r.setPara(`EnName`,`TS.Frm.MapDtlExt`),await r.Insert(),await r.DoMethodReturnString(`InitAttrsOfSelf`)):(r.FK_MapData=f.FK_Frm,r.setPara(`EnName`,`TS.Frm.MapDtlExt`),await r.Update())}return i.info(`设置成功,请关闭或者设置其他元素,进行编辑.`),new o(t.CloseAndReload)}DescAttrs=`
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