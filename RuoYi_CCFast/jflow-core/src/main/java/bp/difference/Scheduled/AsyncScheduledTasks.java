package bp.difference.Scheduled;

import bp.da.Log;
import bp.difference.SystemConfig;
import bp.tools.OkHttpUtil;
import bp.wf.dts.ccbpmServices;
import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/**
 * 异步执行定时任务（避免阻塞）
 */
@Component
public class AsyncScheduledTasks {

    /**
     * 每1分钟执行一次项目中涉及的定时配置
     */
    @Async
    @Scheduled(fixedDelay = 60000)
    public void asyncSysTask() {
        if(!SystemConfig.IsEnableScheduler()){
            return ;
        }
        long start = System.currentTimeMillis();
        Log.DebugWriteInfo("任务开始执行");
        try {
            String hosturl=SystemConfig.getHostURL();
            String url =(hosturl.endsWith("/")?hosturl:hosturl+"/") + "WF/API/DTS_ExecuteTimeTrigger";
            OkHttpUtil.doGet(url);
        } catch (Exception e) {
            Log.DebugWriteError("系统定时任务执行异常："+e.getMessage());
        }
        long end = System.currentTimeMillis();
        Log.DebugWriteInfo("任务结束，耗时："+ (end - start)+" ms");
    }
}