var I=Object.defineProperty;var w=(n,l,t)=>l in n?I(n,l,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[l]=t;var m=(n,l,t)=>w(n,typeof l!="symbol"?l+"":l,t);var S=(n,l,t)=>new Promise((s,a)=>{var c=e=>{try{o(t.next(e))}catch(i){a(i)}},D=e=>{try{o(t.throw(e))}catch(i){a(i)}},o=e=>e.done?s(e.value):Promise.resolve(e.value).then(c,D);o((t=t.apply(n,l)).next())});import{V as R,O as F,B as N,G as b,k as u,t as h,q as P}from"./entry/index-CAik1gEW-1761303463927.js";import{SyncData as y}from"./SyncData-CN1Zovws.js";import{SyncDataField as K}from"./SyncDataField-DPMl84Vb.js";import"./vue-DTi-L95t.js";import"./antd-COCqnrzr.js";class q extends R{constructor(){super("GPN_SyncData");m(this,"APIOfSystem",`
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
  `);m(this,"APIOfSelf",`
 ### 帮助
 - 请输入API地址。
 - 格式为: \`http://xxx.xxx.xxxx\`

 ### 写入数据说明
- 系统会把流程的\`主表数据\`、\`从表数据\`、\`从表附件数据\`、\`表格附件附件数据\`形成一个JSON传入到您的接口里。
- 您需要接收这个JSON数据实体来处理它。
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
`);m(this,"DBSrc",`
  #### 帮助
  - 数据源：就是链接数据库的工具.
  - 如果没有您的数据源，需要在系统管理里创建一个数据源.
`);m(this,"DBSrcTable",`
  #### 帮助
  - 选择要同步数据的表.
  - 注意不能选择视图
  - 完成之后就需要设置字段的同步对应关系.

`);this.PageTitle="新建数据同步",this.ForEntityClassID="TS.AttrFlow.SyncData"}Init(){return S(this,null,function*(){this.AddGroup("A","新建数据同步"),this.AddBlank("APIOfSystem","同步到内置的API接口",this.APIOfSystem),this.TextBox1_Name("APIOfSelf","同步到API接口",this.APIOfSelf,"输入API","http://","请输入API接口地址");const t=F.srcDBSrc;this.SelectItemsByList("DBSrc","数据源",this.DBSrc,!1,t),this.SelectItemsByList("DBSrc.Table","表",this.DBSrcTable,!1,this.DBSrc_GenerTables),this.SelectItemsByList("DBSrc.Table.PKField","表的主键",this.DBSrcTable,!1,this.DBSrc_GenerTable_PKField,!0,!0),this.SelectItemsByList("DBSrc.Table.PKField.Fields","要同步的字段",this.DBSrcTable,!0,this.DBSrc_GenerTable_PKField,!0,!0);const s=this.RequestVal("RefPKVal"),a="ND"+Number(s)+"Rpt",c=F.SQLOfFrmsFields(s,a);this.SelectItemsByList("DBSrc.Table.PKField.Fields.Frm","数据源表单",this.HelpUn,!1,c),this.AddGroup("B","数据源管理"),this.AddBlank("AdminDBSrc","数据源维护",""),this.AddBlank("AdminDBSrc.ToUrl","修改","")})}GenerSorts(){return S(this,null,function*(){return Promise.resolve([])})}DBSrc_GenerTables(){return S(this,null,function*(){const t=this.RequestVal("tb1","DBSrc"),s=new N("BP.Sys.SFDBSrc",t);yield s.Retrieve();const a=yield s.DoMethodReturnJSON("GetTablesJson");return JSON.stringify(a)})}DBSrc_GenerTable_PKField(){return S(this,null,function*(){const t=this.RequestVal("tb1","DBSrc"),s=this.RequestVal("tb1","DBSrc.Table"),a=new N("BP.Sys.SFDBSrc",t);yield a.Retrieve();const c=yield a.DoMethodReturnJSON("GetTableFieldsJson",s);return JSON.stringify(c)})}Save_TextBox_X(t,s,a,c,D){return S(this,null,function*(){if(t=="AdminDBSrc"||t=="AdminDBSrc.ToUrl"){const e="/@/WF/Comm/Search.vue?EnName=TS.Sys.SFDBSrc";return new b(u.GoToUrl,e)}const o=this.RequestVal("RefPKVal");if(console.warn("未使用的变量:",s,D),a==="APIOfSystem"){const e=new y;e.FlowNo=o,e.SyncType="APIOfSystem",e.SyncTypeT="系统内置的API",e.Note=a+c,e.DBSrc=a,e.SetPara("EnName","TS.AttrFlow.SyncDataByAPI"),yield e.Insert();const i="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.MyPK;return new b(u.GoToUrl,i)}if(t==="APIOfSelf"){const e=new y;e.FlowNo=o,e.SyncType="APIOfSelf",e.Note="同步到API接口："+a,e.APIUrl=a,e.PTable="无",e.PTableName="无",e.TablePKName="无",e.TablePKType="无",e.FrmID="无",e.FrmName="无",e.SetPara("EnName","TS.AttrFlow.SyncDataByAPI"),yield e.Insert();const i=h.UrlEnOnly(e.GetParaString("EnName",""),e.MyPK);return new b(u.GoToUrl,i)}if(t!=="DBSrc"&&!(t=="DBSrc.Table"||t==="DBSrc.Table.PKField"||t=="DBSrc.Table.PKField.Fields")){if(t==="DBSrc.Table.PKField.Fields.Frm"){const e=new y;e.FlowNo=o,e.SyncType="DBSrc",e.SyncTypeT="数据源",e.Note="把流程数据同步到数据源上:"+this.RequestVal("tb1","DBSrc"),e.DBSrc=this.RequestVal("tb1","DBSrc"),e.DBSrcT=this.RequestVal("tb2","DBSrc"),e.Src=this.RequestVal("tb1","DBSrc"),e.SetPara("EnName","TS.AttrFlow.SyncDataByDBSrc"),e.PTable=this.RequestVal("tb1","DBSrc.Table"),e.PTableName=this.RequestVal("tb2","DBSrc.Table"),e.FrmID=this.RequestVal("tb1","DBSrc.Table.PKField.Fields.Frm"),e.FrmName=this.RequestVal("tb2","DBSrc.Table.PKField.Fields.Frm");const i=this.RequestVal("tb1","DBSrc.Table.PKField").split("=");e.TablePKName=i[0],e.TablePKType=i[1],yield e.Insert();const B=this.RequestVal("tb1","DBSrc.Table.PKField.Fields").split(","),A=this.RequestVal("tb2","DBSrc.Table.PKField.Fields").split(","),r=new K;for(let d=0;d<B.length;d++){const f=B[d],T=f.split("=")[0],p=f.split("=")[1].toLowerCase();T==e.TablePKName||(r.MyPK=e.PKVal+"_"+T,(yield r.IsExits())==!0)||(r.RefPKVal=e.PKVal,r.AttrKey=T,r.AttrName=A[d],p.includes("int")==!0&&(r.AttrType=P.AppFloat,r.AttrTypeT="数值"),p.includes("char")==!0&&(r.AttrType=P.AppString,r.AttrTypeT="文本"),p.includes("int")==!0&&(r.AttrType=P.AppInt,r.AttrTypeT="整形"),r.FrmID=e.FrmID,r.FlowNo=this.RefPKVal,yield r.Insert())}const O=h.UrlEnOnly(e.GetParaString("EnName",""),e.MyPK);return new b(u.GoToUrl,O)}alert("没有判断的页面类型:["+t+"]")}})}}export{q as GPN_SyncData};
