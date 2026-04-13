import{GM as e,ZP as t,cN as n,dP as r,fP as i,rF as a}from"./mobile-app-CtoiDAbU.js";import{RecReadonly as o}from"./RecReadonly-scrryC8e.js";import{RecReadonlyFieldString as s}from"./RecReadonlyFieldString-DizmdZvi.js";var c=class extends i{constructor(){super(`GPN_RecReadonly`),this.ForEntityClassID=`TS.CCBill.RecReadonly`,this.PageTitle=`单记录只读规则`}async GenerSorts(){return Promise.resolve([])}async Init(){this.AddGroup(`A`,`单记录只读规则`),this.TextSQL(`BySQL`,`按照SQL计算`,this.None,`请输入查询SQL语句`,``,`请阅读帮助,注意格式.`);let e=t.SQLOfGpnRecReadonly(this.RefPKVal);this.SelectItemsByList(`ByField`,`选择字段`,this.ByField_Help,!1,e)}async Save_TextBox_X(t,i,c,l,u){let d=this.RequestVal(`RefPKVal`),f=new o;if(f.MyPK=d+`_`+t+`_RecReadonly`,await f.RetrieveFromDBSources()==1)return new r(a.Message,`该选项已经存在，请点击修改。`);f.FrmID=d,f.MarkID=t,f.DBRole=`RecReadonly`,f.MarkName=this.GetPageName(t),f.Docs=`无`;let p=`TS.CCBill.RecReadonly`;if(t==`BySQL`&&(p=`TS.CCBill.RecReadonlySQL`),t==`ByField`&&(p=`TS.CCBill.RecReadonlyField`),f.SetPara(`EnName`,p),await f.Insert(),t===`BySQL`){f.Doc=c,await f.Update();let t=e.UrlEn(p,f.MyPK);return new r(a.GoToUrl,t)}if(t===`ByField`){let t=new s;t.MyPK=f.MyPK,await t.RetrieveFromDBSources();let i=new n(c);i.MyPK=c,await i.Retrieve();let o=`TS.CCBill.RecReadonlyFieldString`;i.LGType===1&&(o=`TS.CCBill.RecReadonlyFieldEnum`,t.UIBindKey=i.UIBindKey),i.LGType>=2&&(o=`TS.CCBill.RecReadonlyFieldString`),i.LGType===0&&i.IsNum&&(o=`TS.CCBill.RecReadonlyFieldNum`),t.AttrID=c,t.AttrKey=i.KeyOfEn,t.AttrName=l,t.OperatorMark=`=`,t.OperatorT=`等于`,t.OperatorValue=`0`,t.OperatorValueT=`未设置`,t.Idx=100,t.SetPara(`EnName`,o),await t.Update();let u=e.UrlEn(o,f.MyPK);return new r(a.GoToUrl,u)}return new r(a.Error,`没有判断的PageID:`+t)}None=`
  #### 帮助
  - 控制的内容为,如何让表单只读.
  #### 控制解析规则.
  1. 按照SQL计算: 设置的SQL返回值执行后大于 0 成立, 否则不成立.
  1. 按照字段值: 设置的字段值，否则不成立.
`;ByField_Help=`
#### 选择字段
- **功能说明**: 根据表单字段的值来控制表单是否只读
- **操作步骤**:
  1. 从字段列表中选择一个字段
  2. 系统会自动创建字段只读规则
  3. 可以设置字段值的判断条件
- **适用场景**: 
  - 需要根据字段值控制表单只读
  - 需要根据业务条件控制表单状态
- **注意事项**: 
  - 只能选择表单中已存在的字段
  - 需要设置字段值的判断条件
  - SQL计算：SQL返回值大于0时表单只读
  - 字段值计算：字段值满足条件时表单只读
`};export{c as GPN_RecReadonly};