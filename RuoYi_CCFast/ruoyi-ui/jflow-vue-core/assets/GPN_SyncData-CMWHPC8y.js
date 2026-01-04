var w=Object.defineProperty;var R=(n,i,t)=>i in n?w(n,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[i]=t;var p=(n,i,t)=>R(n,typeof i!="symbol"?i+"":i,t);var m=(n,i,t)=>new Promise((s,r)=>{var o=l=>{try{d(t.next(l))}catch(e){r(e)}},b=l=>{try{d(t.throw(l))}catch(e){r(e)}},d=l=>l.done?s(l.value):Promise.resolve(l.value).then(o,b);d((t=t.apply(n,i)).next())});import{V as J,y as F,B as h,G as u,k as T,t as O,q as f}from"./entry/index-BxABNOAN-1767487484436.js";import{SyncData as B}from"./SyncData-WXyfMDYR.js";import{SyncDataField as K}from"./SyncDataField-Cyhe03AP.js";import"./vue-3QyFLXOr.js";import"./antd-D6ttgieH.js";class E extends J{constructor(){super("GPN_SyncData");p(this,"APIOfSystem",`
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

`);this.PageTitle="新建数据同步",this.ForEntityClassID="TS.AttrFlow.SyncData"}Init(){return m(this,null,function*(){this.AddGroup("A","新建数据同步"),this.TextBox1_Name("APIOfSelf","同步到API接口",this.APIOfSelf,"输入API","http://","请输入API接口地址");const t=F.srcDBSrc,s=[{No:"0",Name:"新增"},{No:"1",Name:"修改"},{No:"2",Name:"删除"}];this.SelectItemsByList("APIOfSelf.opera","操作类型",this.DBSDBSrcOperarc,!1,JSON.stringify(s)),this.SelectItemsByList("DBSrc","数据源",this.DBSrc,!1,t),this.SelectItemsByList("DBSrc.opera","操作类型",this.DBSDBSrcOperarc,!1,JSON.stringify(s)),this.SelectItemsByList("DBSrc.opera.Table","表",this.DBSrcTable,!1,this.DBSrc_GenerTables),this.SelectItemsByList("DBSrc.opera.Table.PKField","表的主键",this.DBSrcTable,!1,this.DBSrc_GenerTable_PKField,!0,!0),this.SelectItemsByList("DBSrc.opera.Table.PKField.Fields","要同步字段",this.DBSrcTable,!0,this.DBSrc_GenerTable_PKField,!0,!0);const r=this.RequestVal("RefPKVal"),o="ND"+Number(r)+"Rpt",b=F.SQLOfFrmsFields(r,o);this.SelectItemsByList("DBSrc.opera.Table.PKField.Fields.Frm","数据源表单",this.HelpUn,!1,b),this.AddGroup("B","数据源管理"),this.AddBlank("AdminDBSrc","数据源维护",""),this.AddBlank("AdminDBSrc.ToUrl","修改","")})}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}DBSrc_GenerTables(){return m(this,null,function*(){const t=this.RequestVal("tb1","DBSrc"),s=new h("BP.Sys.SFDBSrc",t);yield s.Retrieve();const r=yield s.DoMethodReturnJSON("GetTablesJson");return JSON.stringify(r)})}DBSrc_GenerTable_PKField(){return m(this,null,function*(){const t=this.RequestVal("tb1","DBSrc"),s=this.RequestVal("tb1","DBSrc.opera.Table"),r=new h("BP.Sys.SFDBSrc",t);yield r.Retrieve();const o=yield r.DoMethodReturnJSON("GetTableFieldsJson",s);return JSON.stringify(o)})}Save_TextBox_X(t,s,r,o,b,d){return m(this,null,function*(){if(t=="AdminDBSrc"||t=="AdminDBSrc.ToUrl"){const e="/@/WF/Comm/Search.vue?EnName=TS.Sys.SFDBSrc";return new u(T.GoToUrl,e)}const l=this.RequestVal("RefPKVal");if(console.warn("未使用的变量:",s,b),!(t==="APIOfSystem"||t==="APIOfSelf")){if(t==="APIOfSystem.opera"){const e=new B;e.FlowNo=l,e.SyncType="APIOfSystem",e.SyncTypeT="系统内置的API",e.Note="系统内置的API"+o,e.DBSrc="APIOfSystem",e.OperaType=r,e.SetPara("EnName","TS.AttrFlow.SyncDataByAPI"),yield e.Insert();const c="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.MyPK;return new u(T.GoToUrl,c)}if(t==="APIOfSelf.opera"){const e=new B;e.FlowNo=l,e.SyncType="APIOfSelf",e.SyncTypeT="同步到API接口",e.Note="同步到API接口："+this.RequestVal("tb1","APIOfSelf"),e.APIUrl=this.RequestVal("tb1","APIOfSelf"),e.PTable="无",e.PTableName="无",e.TablePKName="无",e.TablePKType="无",e.FrmID="无",e.FrmName="无",e.OperaType=r,e.SetPara("EnName","TS.AttrFlow.SyncDataByAPI"),yield e.Insert();const c=O.UrlEnOnly(e.GetParaString("EnName",""),e.MyPK);return new u(T.GoToUrl,c)}if(t!=="DBSrc"&&!(t=="DBSrc.opera"||t=="DBSrc.opera.Table"||t==="DBSrc.opera.Table.PKField"||t=="DBSrc.opera.Table.PKField.Fields")){if(t==="DBSrc.opera.Table.PKField.Fields.Frm"){const e=new B;e.FlowNo=l,e.SyncType="DBSrc",e.SyncTypeT="数据源",e.Note="把流程数据同步到数据源上:"+this.RequestVal("tb1","DBSrc"),e.DBSrc=this.RequestVal("tb1","DBSrc"),e.DBSrcT=this.RequestVal("tb2","DBSrc"),e.Src=this.RequestVal("tb1","DBSrc"),e.PTable=this.RequestVal("tb1","DBSrc.opera.Table"),e.PTableName=this.RequestVal("tb2","DBSrc.opera.Table"),e.OperaType=this.RequestVal("tb1","DBSrc.opera"),e.SetPara("EnName",e.OperaType===2?"TS.AttrFlow.SyncDataByDBSrcDel":"TS.AttrFlow.SyncDataByDBSrc"),e.FrmID=this.RequestVal("tb1","DBSrc.opera.Table.PKField.Fields.Frm"),e.FrmName=this.RequestVal("tb2","DBSrc.opera.Table.PKField.Fields.Frm");const c=this.RequestVal("tb1","DBSrc.opera.Table.PKField").split("=");e.TablePKName=c[0],e.TablePKType=c[1],yield e.Insert();const P=this.RequestVal("tb1","DBSrc.opera.Table.PKField.Fields").split(","),A=this.RequestVal("tb2","DBSrc.opera.Table.PKField.Fields").split(","),a=new K;for(let D=0;D<P.length;D++){const N=P[D],y=N.split("=")[0],S=N.split("=")[1].toLowerCase();y==e.TablePKName||(a.MyPK=e.PKVal+"_"+y,(yield a.IsExits())==!0)||(a.RefPKVal=e.PKVal,a.AttrKey=y,a.AttrName=A[D],(S.includes("float")==!0||S.includes("decimal")||S.includes("float"))&&(a.AttrType=f.AppFloat,a.AttrTypeT="数值"),(S.includes("char")==!0||S.includes("text")==!0)&&(a.AttrType=f.AppString,a.AttrTypeT="文本"),S.includes("int")==!0&&(a.AttrType=f.AppInt,a.AttrTypeT="整形"),a.FrmID=e.FrmID,a.FlowNo=this.RefPKVal,yield a.Insert())}const I=O.UrlEnOnly(e.GetParaString("EnName",""),e.MyPK);return new u(T.GoToUrl,I)}alert("没有判断的页面类型:["+t+"]")}}})}}export{E as GPN_SyncData};
