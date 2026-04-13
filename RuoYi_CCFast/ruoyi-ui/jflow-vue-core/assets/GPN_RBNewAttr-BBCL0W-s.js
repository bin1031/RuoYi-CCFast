import{ZP as e,_D as t,cN as n,fP as r,mD as i,oB as a,tg as o}from"./mobile-app-CtoiDAbU.js";var s=class extends r{constructor(){super(`GPN_RBNewAttr`),this.ForEntityClassID=`TS.MapExt.RBAttr`,this.PageTitle=`新增影响的元素`}async Init(){this.AddGroup(`A`,`影响的字段`);let t=new n;t.setPKVal(this.RefPKVal),await t.Retrieve();let r=t.FK_MapData;this.SelectItemsByGroupList(`Attr`,`选择影响的字段`,``,!0,e.SQLOfRBNewGroup(r),e.SQLOfFrmSummaryFields(r)),this.SelectItemsByList(`Dtl`,`影响的从表`,this.DescDtl,!0,e.SQLOfDtls(r)),this.SelectItemsByList(`Ath`,`影响的附件`,this.DescAth,!0,e.SQLOfFullAth(r))}async GenerSorts(){return null}async Save_TextBox_X(e,r,s,c,l){let u=this.RequestVal(`RefPKVal`),d=new n(u);await d.Retrieve();let f=new o;await f.Retrieve(`EnumKey`,d.UIBindKey);let p=new t;await p.Retrieve(`RefPKVal`,u,`ExtType`,e);let m=s.split(`,`),h=c.split(`,`);console.log(m);for(let t=0;t<f.length;t++){let n=f[t];for(let t=0;t<m.length;t++){let r=m[t],a=new i;a.MyPK=r+`_RBAction_`+n.IntKey,a.setPKVal(r+`_RBAction_`+n.IntKey),p.filter(e=>e.AttrOfOper===r).length>0!=1&&(a.FK_MapData=d.FK_MapData,a.ExtModel=`RBAction`,a.ExtType=e,a.RefPKVal=u,a.AttrOfOper=r,a.Tag=h[t],a.Tag1=n.IntKey,a.Tag2=n.Lab,a.Tag3=`0`,await a.Insert())}}a.info(`设置成功,请关闭或者设置其他元素,进行编辑.`)}DescAttrs=`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  
`;DescDtl=`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`;DescAth=`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`};export{s as GPN_RBNewAttr};