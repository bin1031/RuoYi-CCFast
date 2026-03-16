import{Sj as e,aM as t,ba as n,jA as r,nM as i,nR as a,xj as o}from"./mobile-app-B7PGQM-Z.js";import"./FrmAttachmentSln-CPiyYRud.js";import{FrmNodeField as s,FrmNodeFields as c}from"./FrmNodeField-CiHbeOK7.js";import"./MapDtlSln-BO0HI0Cv.js";import{FrmNodeCtrlSln as l}from"./FrmNodeCtrlSln-CtoLywUT.js";var u=class extends e{constructor(){super(`GPN_FrmNewAttr`),this.ForEntityClassID=`TS.AttrNode.FrmNodeField`,this.PageTitle=`字段权限`}async Init(){this.AddGroup(`A`,`字段权限11`);let e=new l;e.setPKVal(this.RefPKVal),await e.Retrieve();let t=e.FK_Frm,n=i.sqlGroupField(t),r=i.sqlFields(t);this.SelectItemsByGroupList(`Attr`,`字段权限`,``,!0,n,r,!0,e.SelectedAttrs)}async GenerSorts(){return Promise.resolve(JSON.stringify([]))}async Save_TextBox_X(e,i,u,d,f){let p=new l;p.setPKVal(this.RefPKVal),await p.Retrieve();let m=p.FK_Frm,h=new c;await h.Retrieve(n.FK_Node,p.FK_Node,`FK_MapData`,m);for(let e=0;e<h.length;e++){let t=h[e];u.indexOf(t.KeyOfEn+`,`)>=0||await t.Delete()}let g=new r;await g.Retrieve(`FK_MapData`,m);let _=u.split(`,`),v=d.split(`,`);for(let e=0;e<_.length;e++){let t=_[e],n=new s;if(n.MyPK=p.FK_Frm+`_`+p.FK_Node+`_`+t,n.setPKVal(n.MyPK),h.filter(e=>e.KeyOfEn===t).length>0==1)continue;let r=g.filter(e=>e.KeyOfEn==t)[0];n.FK_Flow=p.FK_Flow,n.FK_Node=p.FK_Node,n.FK_MapData=p.FK_Frm,n.KeyOfEn=t,n.Name=v[e],n.EleType=`Field`,n.UIIsEnable=r.UIIsEnable,n.UIVisible=r.UIVisible,n.IsNotNull=r.UIIsInput,n.DefVal=r.DefVal,n.Idx=e,await n.Insert()}return p.SelectedAttrs=u,await p.Update(),a.info(`设置成功,请关闭或者设置其他元素,进行编辑.`),new o(t.CloseAndReload)}DescAttrs=`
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
`};export{u as GPN_FrmNewAttr};