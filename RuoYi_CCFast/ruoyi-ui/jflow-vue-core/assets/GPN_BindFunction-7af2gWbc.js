import{ri as e,vc as t}from"./wf-app-CAdl_I1Q.js";import{cN as n,fP as r}from"./mobile-app-CtoiDAbU.js";var i=class extends r{constructor(){super(`GPN_BindFunction`),this.ForEntityClassID=`TS.MapExt.BindFunction`,this.PageTitle=`新建绑定正则/函数`}Init(){this.AddGroup(`A`,`绑定正则`),this.SelectItemsByGroupList(`RegularExpressionLab`,`绑定正则表达式库`,``,!1,this.Group(),this.List()),this.TextBox2_NameNo(`RegularExpressionSelf`,`自定义正则表达式`,this.RegularExpressionSelf,``,`正则表达式`,`提示信息`,``),this.AddGroup(`B`,`绑定函数`),this.SingleCodeBlock(`JSBody`,`执行函数体`,`输入JS脚本`,this.JSBody)}List(){return JSON.stringify(e.getLabs())}Group(){return JSON.stringify([{No:`onblur,onchange`,Name:`onblur失去焦点,与onchange内容变化`},{No:`onblur`,Name:`onblur失去焦点`},{No:`onchange`,Name:`onchange内容变化`},{No:`onclick`,Name:`onclick点击`},{No:`ondblclick`,Name:`ondblclick双击`},{No:`onkeypress`,Name:`onkeypress当键盘按键被按下并释放一个键时发生`},{No:`onkeyup`,Name:`onkeyup释放键盘按键`}])}async GenerSorts(){return Promise.resolve([{No:`blur`,Name:`blur失去焦点`},{No:`change`,Name:`change内容变化`},{No:`enter`,Name:`回车后事件`}])}async Save_TextBox_X(r,i,a,o,s){let c=this.RequestVal(`RefPKVal`),l=i,u=await this.GetSortName(i),d=new n(c);await d.Retrieve();let f=new t;f.ExtModel=`BindFunction`,f.Tag=l,f.Tag1=u,f.FK_MapData=d.FK_MapData,f.AttrOfOper=d.KeyOfEn,f.RefPKVal=c,f.Tag6=this.GetPageName(r);let p=`TS.MapExt.BindFunction`;if(r===`RegularExpressionLab`){f.ExtType=`RegularExpression`;let t=e.GetEn(a);f.Doc=t.Exp,f.Tag2=t.Message,p=`TS.MapExt.RegularExpression`}r===`RegularExpressionSelf`&&(f.ExtType=`RegularExpression`,f.Doc=o,f.Tag2=a,p=`TS.MapExt.RegularExpression`),r===`JSBody`&&(f.ExtType=`JSBody`,f.Doc=a,p=`TS.MapExt.JSBody`,f.DoWay=`1`),r===`SelfFunc`&&(f.ExtType=`SelfFunc`,f.Doc=o,p=`TS.MapExt.SelfFunc`),f.SetPara(`EnName`,p),await f.Insert();let m=``;return m=`/@/WF/Comm/En.vue?EnName=`+p+`&PKVal=`+f.MyPK,`url@`+m}RegularExpressionLab=`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`;RegularExpressionSelf=`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`;SelfFunc=`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
  -  
`;JSBody=`
#### 帮助
-  输入函数的脚本.
-  系统就会执行这些脚本，在您指定的事件里.
`};export{i as GPN_BindFunction};