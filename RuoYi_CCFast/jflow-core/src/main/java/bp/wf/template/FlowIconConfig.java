package bp.wf.template;

import java.util.concurrent.ThreadLocalRandom;

/**
 * 流程图标配置：集中维护流程可用图标集合，并提供随机获取方法。
 * 图标名称需要与前端使用的第三方图标库保持一致。
 */
public class FlowIconConfig {

	/**
	 * 流程图标候选集合。
	 * <p>
	 * 请根据前端实际使用的图标库调整这些名称，保证能够正常渲染。
	 * 这里给出一批通用示例：icon-people 仍然保留在集合中，方便兼容当前样式。
	 * </p>
	 */
    private static final String[] FLOW_ICON_CANDIDATES = new String[] {
            "icon-user",
            "icon-people",
            "icon-user-female",
            "icon-user-follow",
            "icon-user-following",

            "icon-login",
            "icon-emotsmile",

            "icon-map",
            "icon-location-pin",
            "icon-direction",
            "icon-directions",
            "icon-compass",

            "icon-menu",
            "icon-list",
            "icon-options",
            "icon-options-vertical",

            "icon-check",
            "icon-clock",
            "icon-plus",
            "icon-event",

            "icon-organization",
            "icon-trophy",
            "icon-screen-smartphone",
            "icon-screen-desktop",
            "icon-plane",
            "icon-notebook",

            "icon-folder",
            "icon-doc",
            "icon-picture",
            "icon-bell",
            "icon-star",
            "icon-home",
            "icon-grid",
            "icon-chart"
    };

	/**
	 * 获取一个随机流程图标名称。
	 * <p>
	 * - 如果候选集合为空或发生异常，则回退到安全默认值 \"icon-people\"；
	 * - 调用方只需要将返回值写入流程的 ICON 字段即可。
	 * </p>
	 */
	public static String getRandomFlowIcon() {
		try {
			if (FLOW_ICON_CANDIDATES == null || FLOW_ICON_CANDIDATES.length == 0) {
				return "icon-people";
			}
			int idx = ThreadLocalRandom.current().nextInt(FLOW_ICON_CANDIDATES.length);
			String icon = FLOW_ICON_CANDIDATES[idx];
			if (icon == null || icon.isEmpty()) {
				return "icon-people";
			}
			return icon;
		} catch (Exception ex) {
			return "icon-people";
		}
	}
}

