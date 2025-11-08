package bp.tools;

import java.util.Arrays;
import java.util.Map;
import java.util.stream.Collectors;

public class EmpStatisticsUtil {
    /**
     * 格式化处理人及对应的子线程数量
     *
     * @param empsExt 原始格式字符串（如 ~吕克明~段松涛~段松涛）
     * @return 格式化结果（如 1个子线程分配给吕克明、2个子线程分配给段松涛）
     */
    public static String formatEmpsWithThreads(String empsExt) {
        if (empsExt == null || empsExt.trim().isEmpty()) {
            return "";
        }
        // 拆分处理人（去除首尾~，按~分割）
        String[] emps = empsExt.replaceAll("^~|~$", "").split("~");
        if (emps.length == 0) {
            return "";
        }
        // 统计每个处理人对应的子线程数量
        Map<String, Long> countMap = Arrays.stream(emps)
                .collect(Collectors.groupingBy(e -> e, Collectors.counting()));
        // 拼接为“X个子线程分配给Y”格式，用顿号分隔
        return countMap.entrySet().stream()
                .map(entry -> entry.getValue() + "个子线程分配给" + entry.getKey())
                .collect(Collectors.joining("、"));
    }

    public static int threadCount(String empsExt){
        if (empsExt == null || empsExt.trim().isEmpty()) {
            return 0;
        }
        // 拆分处理人（去除首尾~，按~分割）
        String[] emps = empsExt.replaceAll("^~|~$", "").split("~");
        return emps.length;
    }
}
