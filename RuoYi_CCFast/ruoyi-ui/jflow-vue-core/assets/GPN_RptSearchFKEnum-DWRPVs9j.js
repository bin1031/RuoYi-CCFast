import{Tl as e}from"./wf-app-BffwM3uj.js";import{Sj as t,aM as n,nM as r,nR as i,xj as a}from"./mobile-app-B7PGQM-Z.js";import{t as o}from"./RptSearchFKEnum-B8rvn9Ja.js";var s=class extends t{constructor(){super(`GPN_RptSearchFKEnum`),this.ForEntityClassID=`TS.RptPage.RptSearchFKEnum`,this.PageTitle=`新建查询条件`}Init(){this.AddGroup(`A`,`新建查询条件`),this.SelectItemsByGroupList(`1`,`选择外键枚举字段`,this.Docs2,!0,r.SQLEnumSFTableGroup,r.SQLEnumMainAndSFTable)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,r,s,c,l){let u=this.RequestVal(`RefPKVal`);if(s){let t=s.split(`,`),n=c.split(`,`),r=0;for(let a of t){if(a){let t=new o;t.FrmID=u,t.KeyOfEn=a,t.Name=n[r],t.UIBindKey=a;let s=new e;s.No=a,await s.IsExits()?t.IsEnum=1:t.IsEnum=0,t.MyPK=t.FrmID+`_`+t.KeyOfEn,await t.IsExits()==1?i.warning(`该查询条件已经存在：`+t.KeyOfEn):await t.Insert()}r++}}return new a(n.CloseAndReload)}Docs2=`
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

`};export{s as GPN_RptSearchFKEnum};