var f=Object.defineProperty;var C=(a,l,t)=>l in a?f(a,l,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[l]=t;var m=(a,l,t)=>C(a,typeof l!="symbol"?l+"":l,t);var R=(a,l,t)=>new Promise((B,o)=>{var S=e=>{try{s(t.next(e))}catch(n){o(n)}},u=e=>{try{s(t.throw(e))}catch(n){o(n)}},s=e=>e.done?B(e.value):Promise.resolve(e.value).then(S,u);s((t=t.apply(a,l)).next())});import{RecReadonly as p}from"./RecReadonly-CQ8bFBBz.js";import{RecReadonlyFieldString as G}from"./RecReadonlyFieldString-DWgA1XBP.js";import{X as F,y as L,G as d,k as c,r as P,bj as w}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class N extends F{constructor(){super("GPN_RecReadonly");m(this,"None",`
  #### 帮助
  - 控制的内容为,如何让表单只读.
  #### 控制解析规则.
  1. 按照SQL计算: 设置的SQL返回值执行后大于 0 成立, 否则不成立.
  1. 按照字段值: 设置的字段值，否则不成立.
`);m(this,"ByField_Help",`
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
`);this.ForEntityClassID="TS.CCBill.RecReadonly",this.PageTitle="单记录只读规则"}GenerSorts(){return R(this,null,function*(){return Promise.resolve([])})}Init(){return R(this,null,function*(){this.AddGroup("A","单记录只读规则"),this.TextSQL("BySQL","按照SQL计算",this.None,"请输入查询SQL语句","","请阅读帮助,注意格式.");const t=L.SQLOfGpnRecReadonly(this.RefPKVal);this.SelectItemsByList("ByField","选择字段",this.ByField_Help,!1,t)})}Save_TextBox_X(t,B,o,S,u){return R(this,null,function*(){const s=this.RequestVal("RefPKVal"),e=new p;if(e.MyPK=s+"_"+t+"_RecReadonly",(yield e.RetrieveFromDBSources())==1)return new d(c.Message,"该选项已经存在，请点击修改。");e.FrmID=s,e.MarkID=t,e.DBRole="RecReadonly",e.MarkName=this.GetPageName(t),e.Docs="无";let n="TS.CCBill.RecReadonly";if(t=="BySQL"&&(n="TS.CCBill.RecReadonlySQL"),t=="ByField"&&(n="TS.CCBill.RecReadonlyField"),e.SetPara("EnName",n),yield e.Insert(),t==="BySQL"){e.Doc=o,yield e.Update();const r=P.UrlEn(n,e.MyPK);return new d(c.GoToUrl,r)}if(t==="ByField"){const r=new G;r.MyPK=e.MyPK,yield r.RetrieveFromDBSources();const i=new w(o);i.MyPK=o,yield i.Retrieve();let y="TS.CCBill.RecReadonlyFieldString";i.LGType===1&&(y="TS.CCBill.RecReadonlyFieldEnum",r.UIBindKey=i.UIBindKey),i.LGType>=2&&(y="TS.CCBill.RecReadonlyFieldString"),i.LGType===0&&i.IsNum&&(y="TS.CCBill.RecReadonlyFieldNum"),r.AttrID=o,r.AttrKey=i.KeyOfEn,r.AttrName=S,r.OperatorMark="=",r.OperatorT="等于",r.OperatorValue="0",r.OperatorValueT="未设置",r.Idx=100,r.SetPara("EnName",y),yield r.Update();const T=P.UrlEn(y,e.MyPK);return new d(c.GoToUrl,T)}return new d(c.Error,"没有判断的PageID:"+t)})}}export{N as GPN_RecReadonly};
