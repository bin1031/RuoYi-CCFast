import{Sj as e,aM as t,kA as n,nM as r,nR as i,pl as a,xj as o}from"./mobile-app-B7PGQM-Z.js";var s=class extends e{constructor(){super(`GPN_SearchFKEnum`),this.ForEntityClassID=`TS.CCBill.SearchFKEnum`,this.PageTitle=`新建查询条件`}Init(){this.AddGroup(`A`,`新建查询条件`);let e=this.RefPKVal,t=r.SQLOfGpnSearchFKEnum(e);this.SelectItemsByList(`1`,`选择外键枚举字段`,this.Docs2,!1,t)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(e,r,s,c,l){let u=this.RequestVal(`RefPKVal`),d=new a;d.FrmID=u,d.KeyOfEn=s,d.Name=c,d.MyPK=d.FrmID+`_`+d.KeyOfEn,await d.IsExits()==1?i.warning(`该查询条件已经存在：`+d.KeyOfEn):await d.Insert();let f=new n;f.MyPK=d.MyPK,await f.Retrieve(),d.UIBindKey=f.UIBindKey,f.LGType==1&&(d.IsEnum=1),await d.Update();let p=`/@/WF/Comm/En.vue?EnName=TS.CCBill.SearchFKEnum&PKVal=`+d.MyPK;return new o(t.CloseAndReload,p)}Docs2=`
  #### 帮助
  - 按照外键或枚举字段做为查询条件，一个表单里有枚举或者外键字段(能放入到下拉框的字段) 都可以作为查询条件.
  - 比如:按性别、政治面貌、班级来查询.
  - 在上面选择您要查询的字段，点击确定按钮. 每次只能创建一个，如果需要创建多个.
  #### 实现级联查询
  - 请编辑属性: 参考如何设置级联查询.
  #### 实现对查询范围进行控制.
  - 请编辑属性: 参考如何设置查询范围的权限控制.

  #### 配置图
  ![输入图片说明](./resource/CCBill/SearchCond/SearchFKEnumSetting.png "屏幕截图.png")  
  #### 效果图
  - 按照配置的字段显示的查询条件.
  ![输入图片说明](./resource/CCBill/SearchCond/SearchFKEnum.png "屏幕截图.png")  

`};export{s as GPN_SearchFKEnum};