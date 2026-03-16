import{Sl as e}from"./wf-app-BffwM3uj.js";import{Sj as t,aM as n,kA as r,xj as i}from"./mobile-app-B7PGQM-Z.js";var a=class extends t{constructor(){super(`GPN_FieldNumColor`),this.ForEntityClassID=`TS.MapExt.FieldNumColor`,this.PageTitle=`新建颜色范围`}Init(){this.AddGroup(`A`,`绑定正则`),this.TextBox3_NameNoNote(`RegularExpressionSelf`,`设置颜色`,this.Desc1,null,`最小值`,`颜色值(点帮助)`,`最大值`)}async GenerSorts(){return[]}async Save_TextBox_X(t,a,o,s,c){let l=this.RequestVal(`RefPKVal`),u=new r(l);await u.Retrieve();let d=new e;return d.ExtModel=`FieldNumColor`,d.Tag=o,d.Tag1=s,d.Tag2=c,d.FK_MapData=u.FK_MapData,d.AttrOfOper=u.KeyOfEn,d.RefPKVal=l,d.SetPara(`EnName`,`TS.MapExt.FieldNumColor`),await d.Insert(),new i(n.CloseAndReload,`增加成功.`)}Desc1=`
  #### 帮助
  - 用设定的颜色来显示主表或者列表，从表的数据值变化。
  - 颜色    数值：>=MinVal   and 数值 < MinVal
  #### 常用色值
  - 浅粉红  LightPink
  - 深红(猩红) Crimson
  -  	紫色 Purple
  - 靛青/紫兰色  Indigo
  - 	中蓝色  MediumBlue
  - 亮钢蓝 LightSteelBlue
  - 浅绿色(水色) Aqua
  - 春绿色SpringGreen
  - 橄榄 Olive
  - 棕色 Brown
  -  	灰色  Gray
  #### 颜色值
  - 可以通过url: http://xh.5156edu.com/page/z1015m9220j18754.html  获取.
  - 
`};export{a as GPN_FieldNumColor};