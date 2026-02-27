var R=Object.defineProperty;var J=(n,l,t)=>l in n?R(n,l,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[l]=t;var p=(n,l,t)=>J(n,typeof l!="symbol"?l+"":l,t);var b=(n,l,t)=>new Promise((i,a)=>{var S=s=>{try{u(t.next(s))}catch(e){a(e)}},d=s=>{try{u(t.throw(s))}catch(e){a(e)}},u=s=>s.done?i(s.value):Promise.resolve(s.value).then(S,d);u((t=t.apply(n,l)).next())});import{X as K,y as h,B as O,G as o,k as c,r as A,p as f}from"./entry/index-D1KiW6Ye-1772173619516.js";import{SyncData as B}from"./SyncData-FMPWBXOQ.js";import{SyncDataField as V}from"./SyncDataField-CUcnQTej.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class C extends K{constructor(){super("GPN_SyncData");p(this,"APIOfSystem",`
  #### 帮助
  - 选择同步模式: ccbpm提供了三种同步模式.
  - 请仔细阅读每种模式.
  #### 同步到数据源
  - 选择一个数据源,如果列表里没有就配置一个数据源.
  - 选择要同步的表
  - 之后流程字段与表字段的同步关系.
  #### 同步到自定义的API
  - 输入一个API 地址.
  - 系统就会把流程运行的数据同步到这个地址里面去.
  #### 同步到内置的API
  - 系统提供一个内置的API接口，按照设置的同步时间点,系统就会数据写入到这个接口里面去.
  - 您可以重写这个接口，把后把数据写入到指定的位置.
  `);p(this,"APIOfSelf",`
 ### 帮助
 - 请输入API地址。
 - 格式为: \`http://xxx.xxx.xxxx\`

 ### 写入数据说明
- 系统会把流程的\`主表数据\`、\`从表数据\`、\`从表附件数据\`、\`表格附件附件数据\`形成一个JSON传入到您的接口里。
- 您需要接收这个JSON数据实体来处理它。
- 审核立场(FWCView),值表示的含义
  - -2: 没有启用审核组件或者没有配置审核立场，
  - -1: 启用审核组件配置审核立场但没有选择审核立场，
  - 其他值:就是选择的立场
- 下面是JSON示例：

\`\`\`json
{
  "mainTable": {
    "Emps": "",
    "FK_DeptName": "集团总部",
    "FK_NY": "2024-11",
    "SQDept": "集团总部",
    "SQR": "admin",
    "SQRQ": "2024-11-20",
    "ChuFaShiQiDong": "4324",
    "QingJiaYuanYin": "6565",
    "QingJiaLeiXing": "1",
    "FWCView":"1", 
    "oid": "1853315159"
  },
  "dtls": [
    {
      "dtlNo": "ND401MingXiBiao",
      "dtl": [
        {
          "dtlData": {
            "ZiDuan1": "666",
            "ZiDuan2": "777",
            "Idx": "0"
          },
          "dtlAths": []
        }
      ]
    }
  ],
  "aths": [
    {
      "attachmentid": "ND401_QJCLTJ",
      "athdb": {
        "fileFullName": "D%3A%5CJFlow2024%5Cjflow-web%5Csrc%5Cmain%5Cwebapp%5CDataUser%2FUploadFile%5CND401%5C%2F1853315159%2Fbe4b3ad8a85740df950bd029bf46d055.pdf",
        "fileName": "NewPortableDocument1.pdf",
        "sort": "",
        "fileExts": "pdf",
        "rdt": "11-20 10:42",
        "myPK": "be4b3ad8a85740df950bd029bf46d055",
        "refPKVal": "1853315159",
        "rec": "admin",
        "recName": "admin",
        "fk_dept": "100",
        "fk_deptName": "集团总部"
      }
    }
  ]
}
\`\`\`

#### JSON说明
- \`mainTable\` 为主表数据，包含表单中字段值和系统字段值。
- \`dtls\` 为从表数据集合。
- \`aths\` 为附件数据集合，需要注意的是附件全路径（\`fileFullName\`）使用了URL编码，接收到后需要做解码处理。

#### URL解码 NetCore
\`\`\`c#
System.Net.WebUtility.UrlDecode(fileFullName);
\`\`\`
#### URL解码 JAVA
\`\`\`java
import cn.hutool.json.JSONObject;
import cn.hutool.json.JSONUtil;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.SortedMap;
import java.util.TreeMap;
/**
 * Java接收API的例子
 * 注：以下代码仅供参考
 */
@RestController
public class TestController {

    @PostMapping("/testReceive")
    @ResponseBody
    public Object testReceive(@RequestBody Map<String,Object> map){
        System.out.println(map);
        JSONObject obj = JSONUtil.parseObj(map);
        JSONObject mainTable = obj.getJSONObject("mainTable"); //主表数据
        JSONArray dtls = obj.getJSONArray("dtls"); //从表数据集合
        JSONArray aths = obj.getJSONArray("aths"); //附件数据集合
        if(!aths.isEmpty()){
            String fileFullName = aths.getJSONObject(0).getJSONObject("athdb").getStr("fileFullName");
            java.net.URLDecoder.decode(fileFullName, "UTF-8"); //URL解码
        }
        SortedMap<Object, Object> sortedMap = new TreeMap<Object, Object>() {
            private static final long serialVersionUID = 1L;
            {
                put("message", "执行成功");
                put("code", 200);
                put("data", JSONUtil.toJsonStr(JSONUtil.parseObj(map)));
                put("msg", "");
            }};
        return JSONUtil.toJsonStr(sortedMap);
    }
}
\`\`\`
`);p(this,"DBSrc",`
  #### 帮助
  - 数据源：就是链接数据库的工具.
  - 如果没有您的数据源，需要在系统管理里创建一个数据源.
`);p(this,"DBSDBSrcOperarc",`
  #### 帮助
  - 新增：根据设置的同步字段进行插入（同步字段必须包含新增数据主键）。
  - 修改：根据同步的主键值修改其他的同步字段.
  - 删除：根据设置的同步主键字段进行删除。
`);p(this,"DBSrcTable",`
  #### 帮助
  - 选择要同步数据的表.
  - 注意不能选择视图
  - 完成之后就需要设置字段的同步对应关系.

`);p(this,"Frm_Help",`
#### 数据源表单
- **功能说明**: 选择要同步数据的表单
- **操作说明**: 
  - 从表单列表中选择一个表单
  - 系统会列出该表单的所有字段供选择
- **适用场景**: 
  - 需要将流程数据同步到表单
  - 需要将表单数据同步到外部系统
- **注意事项**: 
  - 只能选择已存在的表单
  - 需要选择要同步的字段
  - 需要设置字段的对应关系
`);this.PageTitle="新建数据同步",this.ForEntityClassID="TS.AttrFlow.SyncData"}Init(){return b(this,null,function*(){this.AddGroup("A","新建数据同步"),this.TextBox1_Name("APIOfSelf","同步到API接口",this.APIOfSelf,"输入API","http://","请输入API接口地址");const t=h.srcDBSrc,i=[{No:"0",Name:"新增"},{No:"1",Name:"修改"},{No:"2",Name:"删除"}];this.SelectItemsByList("APIOfSelf.opera","操作类型",this.DBSDBSrcOperarc,!1,JSON.stringify(i)),this.SelectItemsByList("DBSrc","数据源",this.DBSrc,!1,t),this.SelectItemsByList("DBSrc.opera","操作类型",this.DBSDBSrcOperarc,!1,JSON.stringify(i)),this.SelectItemsByList("DBSrc.opera.Table","表",this.DBSrcTable,!1,this.DBSrc_GenerTables),this.SelectItemsByList("DBSrc.opera.Table.PKField","表的主键",this.DBSrcTable,!1,this.DBSrc_GenerTable_PKField,!0,!0),this.SelectItemsByList("DBSrc.opera.Table.PKField.Fields","要同步字段",this.DBSrcTable,!0,this.DBSrc_GenerTable_PKField,!0,!0);const a=this.RequestVal("RefPKVal"),S="ND"+Number(a)+"Rpt",d=h.SQLOfFrmsFields(a,S);this.SelectItemsByList("DBSrc.opera.Table.PKField.Fields.Frm","数据源表单",this.Frm_Help,!1,d),this.AddGroup("B","数据源管理"),this.AddBlank("AdminDBSrc","数据源维护",""),this.AddBlank("AdminDBSrc.ToUrl","修改","")})}GenerSorts(){return b(this,null,function*(){return Promise.resolve([])})}DBSrc_GenerTables(){return b(this,null,function*(){const t=this.RequestVal("tb1","DBSrc"),i=new O("BP.Sys.SFDBSrc",t);yield i.Retrieve();const a=yield i.DoMethodReturnJSON("GetTablesJson");return JSON.stringify(a)})}DBSrc_GenerTable_PKField(){return b(this,null,function*(){const t=this.RequestVal("tb1","DBSrc"),i=this.RequestVal("tb1","DBSrc.opera.Table"),a=new O("BP.Sys.SFDBSrc",t);yield a.Retrieve();const S=yield a.DoMethodReturnJSON("GetTableFieldsJson",i);return JSON.stringify(S)})}Save_TextBox_X(t,i,a,S,d,u){return b(this,null,function*(){if(t=="AdminDBSrc"||t=="AdminDBSrc.ToUrl"){const e="/@/WF/Comm/Search.vue?EnName=TS.Sys.SFDBSrc";return new o(c.GoToUrl,e)}const s=this.RequestVal("RefPKVal");if(t==="APIOfSystem"||t==="APIOfSelf")return new o(c.DoNothing);if(t==="APIOfSystem.opera"){const e=new B;e.FlowNo=s,e.SyncType="APIOfSystem",e.SyncTypeT="系统内置的API",e.Note="系统内置的API"+S,e.DBSrc="APIOfSystem",e.OperaType=a,e.SetPara("EnName","TS.AttrFlow.SyncDataByAPI"),yield e.Insert();const D="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.MyPK;return new o(c.GoToUrl,D)}if(t==="APIOfSelf.opera"){const e=new B;e.FlowNo=s,e.SyncType="APIOfSelf",e.SyncTypeT="同步到API接口",e.Note="同步到API接口："+this.RequestVal("tb1","APIOfSelf"),e.APIUrl=this.RequestVal("tb1","APIOfSelf"),e.PTable="无",e.PTableName="无",e.TablePKName="无",e.TablePKType="无",e.FrmID="无",e.FrmName="无",e.OperaType=a,e.SetPara("EnName","TS.AttrFlow.SyncDataByAPI"),yield e.Insert();const D=A.UrlEnOnly(e.GetParaString("EnName",""),e.MyPK);return new o(c.GoToUrl,D)}if(t==="DBSrc")return new o(c.DoNothing);if(t=="DBSrc.opera"||t=="DBSrc.opera.Table"||t==="DBSrc.opera.Table.PKField"||t=="DBSrc.opera.Table.PKField.Fields")return new o(c.DoNothing);if(t==="DBSrc.opera.Table.PKField.Fields.Frm"){const e=new B;e.FlowNo=s,e.SyncType="DBSrc",e.SyncTypeT="数据源",e.Note="把流程数据同步到数据源上:"+this.RequestVal("tb1","DBSrc"),e.DBSrc=this.RequestVal("tb1","DBSrc"),e.DBSrcT=this.RequestVal("tb2","DBSrc"),e.Src=this.RequestVal("tb1","DBSrc"),e.PTable=this.RequestVal("tb1","DBSrc.opera.Table"),e.PTableName=this.RequestVal("tb2","DBSrc.opera.Table"),e.OperaType=this.RequestVal("tb1","DBSrc.opera");const D=String(e.OperaType);e.SetPara("EnName",D==="2"?"TS.AttrFlow.SyncDataByDBSrcDel":"TS.AttrFlow.SyncDataByDBSrc"),e.FrmID=this.RequestVal("tb1","DBSrc.opera.Table.PKField.Fields.Frm"),e.FrmName=this.RequestVal("tb2","DBSrc.opera.Table.PKField.Fields.Frm");const P=this.RequestVal("tb1","DBSrc.opera.Table.PKField").split("=");e.TablePKName=P[0],e.TablePKType=P[1],yield e.Insert();const N=this.RequestVal("tb1","DBSrc.opera.Table.PKField.Fields").split(","),I=this.RequestVal("tb2","DBSrc.opera.Table.PKField.Fields").split(","),r=new V;for(let T=0;T<N.length;T++){const F=N[T],y=F.split("=")[0],m=F.split("=")[1].toLowerCase();y==e.TablePKName||(r.MyPK=e.PKVal+"_"+y,(yield r.IsExits())==!0)||(r.RefPKVal=e.PKVal,r.AttrKey=y,r.AttrName=I[T],(m.includes("float")==!0||m.includes("decimal")||m.includes("float"))&&(r.AttrType=f.AppFloat,r.AttrTypeT="数值"),(m.includes("char")==!0||m.includes("text")==!0)&&(r.AttrType=f.AppString,r.AttrTypeT="文本"),m.includes("int")==!0&&(r.AttrType=f.AppInt,r.AttrTypeT="整形"),r.FrmID=e.FrmID,r.FlowNo=this.RefPKVal,yield r.Insert())}const w=A.UrlEnOnly(e.GetParaString("EnName",""),e.MyPK);return new o(c.GoToUrl,w)}return new o(c.Error,"没有判断的页面类型:["+t+"]")})}}export{C as GPN_SyncData};
