package bp.wf.httphandler.third;

import bp.ccfast.third.goview.GoviewProject;
import bp.da.*;
import bp.difference.ContextHolderUtils;
import bp.difference.SystemConfig;
import bp.difference.handler.CommonFileUtils;
import bp.en.*;
import bp.sys.EnVerAttr;
import bp.tools.FileAccess;
import bp.web.WebUser;
import bp.wf.template.Cond;
import net.sf.json.JSONObject;

import javax.servlet.http.HttpServletRequest;
import java.io.File;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Date;

/** 
 大屏操作
*/
public class Third_Goview extends bp.difference.handler.DirectoryPageBase
{

    //创建大屏
	public final String createProject() throws Exception {
		String myPk = this.GetRequestVal("myPk").trim();
		GoviewProject goviewProject = new GoviewProject();
		goviewProject.setProjectname(myPk);
		goviewProject.setMyPK(myPk);
		Date currentTime = new Date();
		SimpleDateFormat formatter = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
		String dateString = formatter.format(currentTime);
		goviewProject.setCreatetime(dateString);
		goviewProject.setCreateuserid(WebUser.getNo());
		goviewProject.setState(-1);
		int b = goviewProject.Insert();
		return "创建成功";
	}
}
