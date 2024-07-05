var h=Object.defineProperty;var D=(d,c,e)=>c in d?h(d,c,{enumerable:!0,configurable:!0,writable:!0,value:e}):d[c]=e;var l=(d,c,e)=>D(d,typeof c!="symbol"?c+"":c,e);var a=(d,c,e)=>new Promise((t,n)=>{var s=o=>{try{r(e.next(o))}catch(A){n(A)}},p=o=>{try{r(e.throw(o))}catch(A){n(A)}},r=o=>o.done?t(o.value):Promise.resolve(o.value).then(s,p);r((e=e.apply(d,c)).next())});import i from"./HttpHandler-CfNvwlXy.js";import{MapData as g}from"./MapData-DWeTOcEI.js";import{aY as F,aq as m,ar as u}from"./entry/index-Q52-NmJg-1720170390331.js";import"./vue-C-gSZsqJ.js";import"./antd-ByTyTWuI.js";import"./EnumLab-C2seK_qd.js";import"./GloComm-Cfu0YY5Z.js";import"./FrmTrack-CY3ABRJM.js";import"./DBAccess-B2AubMmQ.js";class E extends F{constructor(){super("GPN_AIFrm");l(this,"Test",`
  #### 说明
  - 为了方便测试，通过AI自动生成测试数据.
  - 用于调试，饼图、柱状图、折线图等操作.
    `);l(this,"AlertCar",`
    我要做一个车辆管理表单。
    基础信息包含车辆编号，名称，车牌号、车辆类型(轿车、工程车、清洁车)等基础字段，请提供.
    从表有如下几个，请给出每个从表的字段。
    车辆配件：
    维修记录：
    出车记录：
    `);l(this,"AlertEmp",`
    我要做一个员工管理表单。
    基础信息包含，姓名，地址，电话，民族(汉族,回族,其他)，性别(女,男)，籍贯(山东，河北...), 备注，附件，概要说明。等基础字段，
    请提供其他的字段.
    从表有如下几个，请给出每个从表的字段。
    教育经历：
    工作经历：
    项目经历：
    `);l(this,"AlertQingJia",`
    我要做一个员工请假单，请提供基础字段.
    `);l(this,"WordAlert",`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
    `);l(this,"DescAIAttrs",`
  #### 帮助
  - 我们把字段交给AI，他能够帮助您分析出来该表单的字段关系，并列表让您确认，辅助您快速准确的完成表单设计。
  - 您可以输入其他的检查要求.
  #### 内置检查内容如下.
    1. 在数值类型的字段里寻找：一个字段值是通过其他字段值通过表达式计算得来. 比如: 合计=单价*数量
    2. 在日期字段里寻找：日期字段不能输入历史日期. 
    3. 在日期字段里寻找：一个日字段大于等于另外一个日期字段.
    4. 可以在字段上增加的正则表达式. 比如：手机号，邮件，地址.
    5. 根据枚举库：把文本类型配备枚举，采用模糊匹配的模式.
    6. 根据字典库：把文本类型配备外键或者外部数据源，采用模糊匹配的模式.
    7. 在日期类型与数值类型的字段中寻找，数值=日期1-日期2 的规则. 
    8. 根据表单名称：在枚举库与字典库里寻找那些字段没有被补充上给与提示.
    `);l(this,"HelpFile",`
    #### 帮助
    - 请上传excel，word,表单图片文件，AI将会根据内容，自动生成内容.
  `);l(this,"SelectAttrs",`
  #### 帮助
  - 系统根据提示词，生成如下字段.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
    `);l(this,"MyIcons",`

    Simple Line Icons
    Font Awesome Icons
    Glyphicons
    
  icon-user
  icon-people
  icon-user-female
  icon-user-follow
  icon-user-following
  icon-user-unfollow
  icon-login
  icon-logout
  icon-emotsmile
  icon-phone
  icon-call-end
  icon-call-in
  icon-call-out
  icon-map
  icon-location-pin
  icon-direction
  icon-directions
  icon-compass
  icon-layers
  icon-menu
  icon-list
  icon-options-vertical
  icon-options
  icon-arrow-down
  icon-arrow-left
  icon-arrow-right
  icon-arrow-up
  icon-arrow-up-circle
  icon-arrow-left-circle
  icon-arrow-right-circle
  icon-arrow-down-circle
  icon-check
  icon-clock
  icon-plus
  icon-minus
  icon-close
  icon-event
  icon-exclamation
  icon-organization
  icon-trophy
  icon-screen-smartphone
  icon-screen-desktop
  icon-plane
  icon-notebook
  icon-mustache
  icon-mouse
  icon-magnet
  icon-energy
  icon-disc
  icon-cursor
  icon-cursor-move
  icon-crop
  icon-chemistry
  icon-speedometer
  icon-shield
  icon-screen-tablet
  icon-magic-wand
  icon-hourglass
  icon-graduation
  icon-ghost
  icon-game-controller
  icon-fire
  icon-eyeglass
  icon-envelope-open
  icon-envelope-letter
  icon-bell
  icon-badge
  icon-anchor
  icon-wallet
  icon-vector
  icon-speech
  icon-puzzle
  icon-printer
  icon-present
  icon-playlist
  icon-pin
  icon-picture
  icon-handbag
  icon-globe-alt
  icon-globe
  icon-folder-alt
  icon-folder
  icon-film
  icon-feed
  icon-drop
  icon-drawer
  icon-docs
  icon-doc
  icon-diamond
  icon-cup
  icon-calculator
  icon-bubbles
  icon-briefcase
  icon-book-open
  icon-basket-loaded
  icon-basket
  icon-bag
  icon-action-undo
  icon-action-redo
  icon-wrench
  icon-umbrella
  icon-trash
  icon-tag
  icon-support
  icon-frame
  icon-size-fullscreen
  icon-size-actual
  icon-shuffle
  icon-share-alt
  icon-share
  icon-rocket
  icon-question
  icon-pie-chart
  icon-pencil
  icon-note
  icon-loop
  icon-home
  icon-grid
  icon-graph
  icon-microphone
  icon-music-tone-alt
  icon-music-tone
  icon-earphones-alt
  icon-earphones
  icon-equalizer
  icon-like
  icon-dislike
  icon-control-start
  icon-control-rewind
  icon-control-play
  icon-control-pause
  icon-control-forward
  icon-control-end
  icon-volume-1
  icon-volume-2
  icon-volume-off
  icon-calendar
  icon-bulb
  icon-chart
  icon-ban
  icon-bubble
  icon-camrecorder
  icon-camera
  icon-cloud-download
  icon-cloud-upload
  icon-envelope
  icon-eye
  icon-flag
  icon-heart
  icon-info
  icon-key
  icon-link
  icon-lock
  icon-lock-open
  icon-magnifier
  icon-magnifier-add
  icon-magnifier-remove
  icon-paper-clip
  icon-paper-plane
  icon-power
  icon-refresh
  icon-reload
  icon-settings
  icon-star
  icon-symbol-female
  icon-symbol-male
  icon-target
  icon-credit-card
  icon-paypal
  icon-social-tumblr
  icon-social-twitter
  icon-social-facebook
  icon-social-instagram
  icon-social-linkedin
  icon-social-pinterest
  icon-social-github
  icon-social-google
  icon-social-reddit
  icon-social-skype
  icon-social-dribbble
  icon-social-behance
  icon-social-foursqare
  icon-social-soundcloud
  icon-social-spotify
  icon-social-stumbleupon
  icon-social-youtube
  icon-social-dropbox
  icon-social-vkontakte
  icon-social-steam 
    `);this.PageTitle="AI表单"}Init(){return a(this,null,function*(){const e=new g;e.No=this.RequestVal("FrmID"),yield e.RetrieveFromDBSources(),this.AddGroup("A","AI表单(主表)"),this.TextArea("BatchAddAttrs","批量增加字段",this.WordAlert,"提示词","电话、邮件、地址","请输入字段比如：电话、邮件、地址?"),this.Table("BatchAddAttrs.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerBatchAttrs);const t=`我要创建一个 ${e.Name} 表单，
    要求如下：
    1. 应用场景:无
    2. 要求字段:无
   `;this.TextArea("AIFrm","输入提示词",this.WordAlert,"提示词",t,"请点击帮助参考如何输入提示词?"),this.Table("AIFrm.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerAttrs),this.AddBlank("AIAttrs","字段分析",this.DescAIAttrs),this.Table("AIAttrs.FX","选择可修复的项目",this.SelectAttrs,!0,this.GenerFX),this.AddBlank("Icon","增加图标","给每个控件设置icon图标."),this.Table("Icon.Save","选择可设置的字段图标",this.SelectAttrs,!0,this.GenerIcon),this.AddBlank("Test","测试数据","为了方便测试，通过AI自动生成测试数据."),this.Table("Test.Save","存储",this.SelectAttrs,!0,this.GenerTest),this.AddGroup("Z","AI表单(从表)"),this.AddBlank("Dtl","输入提示词","为了方便测试，通过AI自动生成测试数据."),this.Table("Dtl.SelectedDtls","选择从表",this.SelectAttrs,!0,this.GenerDtls),this.Table("Dtl.SelectedDtls.Attrs","选择字段",this.SelectAttrs,!0,this.GenerDtlAttrs);const n=`
/// <summary>
/// 节点权限组 属性
/// </summary>
import { UAC } from '/@/bp/en/Map/UAC';
import { Map } from '/@/bp/en/Map/Map';
import { EntitiesMyPK, EntityMyPK } from '/@/bp/en/EntityMyPK';

//节点权限组属性.
export class NodeTeamAttr {
  public static readonly FK_Node = 'FK_Node';
  public static readonly FK_Team = 'FK_Team';
}

/// <summary>
/// 节点权限组
/// </summary>
export class NodeTeam extends EntityMyPK {
  constructor(mypk?: string) {
    super('TS.WF.Template.NodeTeam');
    if (!!mypk) {
      this.MyPK = mypk;
    }
  }

  //实体的权限控制
  public override get HisUAC() {
    const uac = new UAC();
    uac.IsDelete = true;
    uac.IsUpdate = true;
    uac.IsInsert = true;
    return uac;
  }

  public override get EnMap() {
    // if (this._enMap != null)
    //   return this._enMap;
    const map = new Map('WF_NodeTeam', '节点权限组');
    map.AddMyPK();

    map.AddTBInt(NodeTeamAttr.FK_Node, 0, '节点ID', true, false);
    map.AddTBString(NodeTeamAttr.FK_Team, null, '权限组', true, false, 0, 50, 200);

    this._enMap = map;
    return this._enMap;
  }
}

//节点权限组s
export class NodeTeams extends EntitiesMyPK {
  get GetNewEntity(): EntityMyPK {
    return new NodeTeam();
  }

  constructor() {
    super();
  }
}
`,s=`
        public override Map EnMap
        {
            get
            {
                if (this._enMap != null)
                    return this._enMap;

                Map map = new Map("Port_DeptEmp", "部门人员信息");
                map.IndexField = DeptEmpAttr.FK_Dept;

                map.AddMyPK();
                map.AddTBString(DeptEmpAttr.FK_Dept, null, "部门", false, false, 1, 50, 1);
                map.AddDDLEntities(DeptEmpAttr.FK_Emp, null, "操作员", new BP.Port.Emps(), false);
                map.AddTBString(DeptEmpAttr.OrgNo, null, "组织编码", false, false, 0, 50, 50);

                this._enMap = map;
                return this._enMap;
            }
        }`,p=`package bp.port;

import bp.da.*;
import bp.en.*; import bp.en.Map;
import bp.en.Map;

/** 
 部门人员信息 的摘要说明。
*/
public class DeptEmp extends EntityMyPK
{

		///#region 基本属性
	/** 
	 UI界面上的访问控制
	*/
	@Override
	public UAC getHisUAC()
	{
		UAC uac = new UAC();
		uac.OpenForSysAdmin();
		return uac;
	}
	/** 
	 人员
	*/
	public final String getEmpNo()  {
		return this.GetValStringByKey(DeptEmpAttr.FK_Emp);
	}
	public final void setEmpNo(String value) throws Exception
	{
		SetValByKey(DeptEmpAttr.FK_Emp, value);
		this.setMyPK(this.getDeptNo() + "_" + this.getEmpNo());
	}
	/** 
	 部门
	*/
	public final String getDeptNo()  {
		return this.GetValStringByKey(DeptEmpAttr.FK_Dept);
	}
	public final void setDeptNo(String value) throws Exception
	{
		SetValByKey(DeptEmpAttr.FK_Dept, value);
		this.setMyPK(this.getDeptNo() + "_" + this.getEmpNo());
	}
	public final String getOrgNo()  {
		return this.GetValStringByKey(DeptEmpAttr.OrgNo);
	}
	public final void setOrgNo(String value) throws Exception
	{
		SetValByKey(DeptEmpAttr.OrgNo, value);
	}
	public final String getStationNo()  {
		return this.GetValStringByKey(DeptEmpAttr.StationNo);
	}
	public final void setStationNo(String value) throws Exception
	{
		SetValByKey(DeptEmpAttr.StationNo, value);
	}
	public final String getStationNoT()  {
		return this.GetValStringByKey(DeptEmpAttr.StationNoT);
	}
	public final void setStationNoT(String value) throws Exception
	{
		SetValByKey(DeptEmpAttr.StationNoT, value);
	}
	public final String getDeptName()  {
		return this.GetValStringByKey(DeptEmpAttr.DeptName);
	}
	public final void setDeptName(String value) throws Exception
	{
		SetValByKey(DeptEmpAttr.DeptName, value);
	}
		///#endregion

		///#region 构造函数
	/** 
	 工作部门人员信息
	*/
	public DeptEmp()
	{
	}
	/**
	 * 重写基类方法
	 */
	@Override
	public Map getEnMap()
	{
		if (this.get_enMap() != null)
			return this.get_enMap();

		Map map = new Map("Port_DeptEmp", "部门人员信息");
		map.IndexField = DeptEmpAttr.FK_Dept;

		map.AddMyPK();
		map.AddTBString(DeptEmpAttr.FK_Dept, null, "部门", false, false, 1, 50, 1);
		map.AddDDLEntities(DeptEmpAttr.FK_Emp, null, "操作员", new bp.port.Emps(), false);
		map.AddTBString(DeptEmpAttr.OrgNo, null, "组织编码", false, false, 0, 50, 50);

		//For Vue3版本.
		map.AddTBString(DeptEmpAttr.DeptName, null, "部门名称(Vue3)", false, false, 0, 500, 36);
		map.AddTBString(DeptEmpAttr.StationNo, null, "岗位编号(Vue3)", false, false, 0, 500, 36);
		map.AddTBString(DeptEmpAttr.StationNoT, null, "岗位名称(Vue3)", false, false, 0, 500, 36);

		this.set_enMap(map);
		return this.get_enMap();
	}

		///#endregion

	@Override
	protected boolean beforeDelete() throws Exception
	{
		bp.sys.base.Glo.WriteUserLog("删除:" + this.ToJson(), "组织数据操作");
		return super.beforeDelete();
	}
	@Override
	protected boolean beforeInsert() throws Exception
	{
		bp.sys.base.Glo.WriteUserLog("新建:" + this.ToJson(), "组织数据操作");
		return super.beforeInsert();
	}

	@Override
	protected void afterDelete() throws Exception
	{
		DeptEmpStations des = new DeptEmpStations();
		des.Delete("FK_Dept", this.GetValByKey("FK_Dept"), "FK_Emp", this.GetValByKey("FK_Emp"));
		super.afterDelete();
	}

	/** 
	 更新前做的事情
	 
	 @return 
	*/
	@Override
	protected boolean beforeUpdateInsertAction() throws Exception
	{
		if (bp.difference.SystemConfig.getCCBPMRunModel() != bp.sys.CCBPMRunModel.Single && DataType.IsNullOrEmpty(this.getOrgNo()))
		{
			this.setOrgNo(bp.web.WebUser.getOrgNo());
		}
		if (DataType.IsNullOrEmpty(this.getMyPK()) == true)
		{
			if (bp.difference.SystemConfig.getCCBPMRunModel() == bp.sys.CCBPMRunModel.SAAS)
			{
				this.setMyPK(this.getDeptNo() + "_" + this.getEmpNo().replace(this.getOrgNo() + "_",""));
			}
			else
			{
				this.setMyPK(this.getDeptNo() + "_" + this.getEmpNo());
			}
		}
		return super.beforeUpdateInsertAction();
	}
}
`;this.AddGroup("F","实体生成代码"),this.TextArea("CodeTS","生成TS代码","把当前表单生成TS实体代码.","代码模板",n),this.TextArea("CodeTS.review","代码预览","把当前表单生成TSEntity代码.","代码模板",this.GenerCodeTS),this.TextArea("CodeCSharp","生成C#代码","把当前表单生成C#实体代码.","代码模板",s),this.TextArea("CodeCSharp.review","代码预览","把当前表单生成TSEntity代码.","代码模板",this.GenerCodeCS),this.TextArea("CodeJava","生成Java代码","把当前表单生成Java实体代码.","代码模板",p),this.TextArea("CodeJava.review","代码预览","把当前表单生成TSEntity代码.","代码模板",this.GenerCodeJava),this.AddGroup("B","提示词参考"),this.TextArea("Demo1","车辆表单",this.WordAlert,"提示词",this.AlertCar,"请点击帮助参考如何输入提示词?"),this.Table("Demo1.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerAttrs),this.TextArea("Demo2","员工信息表",this.WordAlert,"提示词",this.AlertEmp,"请点击帮助参考如何输入提示词?"),this.Table("Demo2.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerAttrs),this.TextArea("Demo3","请假单",this.WordAlert,"提示词",this.AlertQingJia,"请点击帮助参考如何输入提示词?"),this.Table("Demo3.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerAttrs)})}GenerTest(){return a(this,null,function*(){const e=new i("BP.WF.HttpHandler.WF_Admin_AI");e.AddPara("FrmID",this.RequestVal("FrmID"));const t=yield e.DoMethodReturnJson("AiFrm_TestDBGener");return JSON.stringify(t)})}GenerBatchAttrs(){return a(this,null,function*(){const e=new i("BP.WF.HttpHandler.WF_Admin_AI");e.AddPara("FrmID",this.RequestVal("FrmID"));const t=this.RequestVal("tb1","BatchAddAttrs");e.AddPara("Words",t);const n=yield e.DoMethodReturnJson("AiFrm_GenerBatchAttrs");return JSON.stringify(n)})}GenerAttrs(){return a(this,null,function*(){const e=new i("BP.WF.HttpHandler.WF_Admin_AI");e.AddPara("FrmID",this.RequestVal("FrmID"));let t=this.RequestVal("tb1","AIFrm");(t==null||t==null||t=="")&&(t=this.RequestVal("tb1","Demo1")),(t==null||t==null||t=="")&&(t=this.RequestVal("tb1","Demo2")),(t==null||t==null||t=="")&&(t=this.RequestVal("tb1","Demo3")),e.AddPara("Words",t);const n=yield e.DoMethodReturnJson("AiFrm_GenerAttrs");return JSON.stringify(n)})}GenerFX(){return a(this,null,function*(){const e=new i("BP.WF.HttpHandler.WF_Admin_AI");e.AddPara("FrmID",this.RequestVal("FrmID")),e.AddPara("Words",this.RequestVal("tb1","AIAttrs"));const t=yield e.DoMethodReturnJson("CheckFrm_GenerFX");return JSON.stringify(t)})}GenerDtls(){return a(this,null,function*(){const e=new i("BP.WF.HttpHandler.WF_Admin_AI");e.AddPara("FrmID",this.RequestVal("FrmID")),e.AddPara("Words",this.RequestVal("tb1","Dtl"));const t=yield e.DoMethodReturnJson("AiFrm_DtlsGener");return JSON.stringify(t)})}GenerDtlAttrs(){return a(this,null,function*(){const e=new i("BP.WF.HttpHandler.WF_Admin_AI");e.AddPara("FrmID",this.RequestVal("FrmID")),e.AddPara("DtlID",this.RequestVal("tb1","Dtl.SelectedDtls"));const t=yield e.DoMethodReturnJson("AiFrm_DtlAttrs");return JSON.stringify(t)})}GenerIcon(){return a(this,null,function*(){const e=new i("BP.WF.HttpHandler.WF_Admin_AI");e.AddPara("FrmID",this.RequestVal("FrmID")),e.AddPara("Words",this.RequestVal("tb1","Icon"));const t=yield e.DoMethodReturnJson("AiFrm_IconGener");return JSON.stringify(t)})}GenerCodeTS(){return a(this,null,function*(){const e="javascript",t=this.RequestVal("tb1","CodeTS"),n=new i("BP.WF.HttpHandler.WF_Admin_AI");return n.AddPara("FrmID",this.RequestVal("FrmID")),n.AddPara("Words",t),n.AddPara("code",e),yield n.DoMethodReturnString("CodeGener_Save")})}GenerCodeCS(){return a(this,null,function*(){const e="csharp",t=this.RequestVal("tb1","CodeCS"),n=new i("BP.WF.HttpHandler.WF_Admin_AI");return n.AddPara("FrmID",this.RequestVal("FrmID")),n.AddPara("Words",t),n.AddPara("code",e),yield n.DoMethodReturnString("CodeGener_Save")})}GenerCodeJava(){return a(this,null,function*(){const e="java",t=this.RequestVal("tb1","CodeJava"),n=new i("BP.WF.HttpHandler.WF_Admin_AI");return n.AddPara("FrmID",this.RequestVal("FrmID")),n.AddPara("Words",t),n.AddPara("code",e),yield n.DoMethodReturnString("CodeGener_Save")})}GenerCode(){return a(this,null,function*(){let e="javascript",t=this.RequestVal("tb1","CodeTS"),n=t;t!=null&&t!=null&&t!=""&&(e="csharp",n=t),t=this.RequestVal("tb1","CodeCSharp"),t!=null&&t!=null&&t!=""&&(e="csharp",n=t),t=this.RequestVal("tb1","CodeJava"),t!=null&&t!=null&&t!=""&&(e="java",n=t);const s=new i("BP.WF.HttpHandler.WF_Admin_AI");s.AddPara("FrmID",this.RequestVal("FrmID")),s.AddPara("Words",n),s.AddPara("code",e);const p=yield s.DoMethodReturnString("CodeGener_Save");return JSON.stringify(p)})}GenerSorts(){return a(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,t,n,s,p){return a(this,null,function*(){if(e.includes("SelectedAttrs")){const r=new i("BP.WF.HttpHandler.WF_Admin_AI");r.AddPara("FrmID",this.RequestVal("FrmID")),r.AddPara("SelectedAttrs",n);const o=this.RequestVal("tb1","BatchAddAttrs");o!=null&&o.length>0&&r.AddPara("AttrsFromType","FrmAttrBatch");const A=yield r.DoMethodReturnString("AiFrm_SaveAttrs");return new m(u.CloseAndReload,A)}if(e.includes("Dtl.SelectedDtls.Attrs")){const r=new i("BP.WF.HttpHandler.WF_Admin_AI");r.AddPara("FrmID",this.RequestVal("FrmID")),r.AddPara("DtlID",this.RequestVal("tb1","Dtl.SelectedDtls")),r.AddPara("SelectedAttrs",n);const o=yield r.DoMethodReturnString("AiFrm_DtlSaveAttrs");return new m(u.CloseAndReload,o)}if(e.includes("AIAttrs.FX")){const r=new i("BP.WF.HttpHandler.WF_Admin_AI");r.AddPara("FrmID",this.RequestVal("FrmID")),r.AddPara("Vals",n);const o=yield r.DoMethodReturnString("CheckFrm_GenerSave");return new m(u.CloseAndReload,o)}if(e.includes("Test.Save")){const r=new i("BP.WF.HttpHandler.WF_Admin_AI");r.AddPara("FrmID",this.RequestVal("FrmID")),r.AddPara("Vals",n);const o=yield r.DoMethodReturnString("AiFrm_TestDBSave");return new m(u.CloseAndReload,o)}if(e.includes("Icon.Save")){const r=new i("BP.WF.HttpHandler.WF_Admin_AI");r.AddPara("FrmID",this.RequestVal("FrmID")),r.AddPara("Vals",n);const o=yield r.DoMethodReturnString("AiFrm_IconSave");return new m(u.CloseAndReload,o)}if(e=="File"){alert("开发中.");const r=new i("BP.WF.HttpHandler.Admin_AI");r.AddFile(this.UploadFile),r.AddPara("FlowNo",this.RequestVal("FrmID"));let o=yield r.DoMethodReturnString("AiFrm_File");return typeof o=="string"&&o.includes("@")&&(o=o.split("@").join(`
`)),new m(u.Message,o)}})}}export{E as GPN_AIFrm};
