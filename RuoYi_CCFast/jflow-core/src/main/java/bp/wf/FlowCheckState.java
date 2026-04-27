package bp.wf;

import bp.da.DataType;
import bp.en.Entity;

import java.util.Objects;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * 流程检查状态.
 * 使用进程内存保存，避免检查执行期间设计端继续写入导致数据被旧快照回写覆盖。
 */
public class FlowCheckState
{
	public interface Listener
	{
		void onStateChanged(String flowNo, boolean checking);
	}

	private static final ConcurrentHashMap<String, Long> checkingFlows = new ConcurrentHashMap<>();
	private static final CopyOnWriteArrayList<Listener> listeners = new CopyOnWriteArrayList<>();
	private static final long staleMillis = 30 * 60 * 1000L;

	private static long now()
	{
		return System.currentTimeMillis();
	}

	private static void notifyStateChanged(String flowNo, boolean checking)
	{
		if (DataType.IsNullOrEmpty(flowNo))
		{
			return;
		}
		for (Listener listener : listeners)
		{
			if (listener == null)
			{
				continue;
			}
			try
			{
				listener.onStateChanged(flowNo, checking);
			}
			catch (RuntimeException ignored)
			{
			}
		}
	}

	private static boolean clearIfExpired(String flowNo, Long startedAt)
	{
		if (startedAt == null)
		{
			return false;
		}
		if (now() - startedAt > staleMillis)
		{
			if (checkingFlows.remove(flowNo, startedAt))
			{
				notifyStateChanged(flowNo, false);
				return true;
			}
		}
		return false;
	}

	public static void registerListener(Listener listener)
	{
		if (listener == null)
		{
			return;
		}
		listeners.addIfAbsent(listener);
	}

	public static void unregisterListener(Listener listener)
	{
		if (listener == null)
		{
			return;
		}
		listeners.remove(listener);
	}

	public static boolean tryBeginCheck(String flowNo)
	{
		if (DataType.IsNullOrEmpty(flowNo))
		{
			return true;
		}

		while (true)
		{
			Long startedAt = checkingFlows.get(flowNo);
			boolean expiredCleared = clearIfExpired(flowNo, startedAt);
			if (expiredCleared == false && startedAt != null && checkingFlows.containsKey(flowNo))
			{
				return false;
			}

			if (checkingFlows.putIfAbsent(flowNo, now()) == null)
			{
				notifyStateChanged(flowNo, true);
				return true;
			}
		}
	}

	public static void endCheck(String flowNo)
	{
		if (DataType.IsNullOrEmpty(flowNo))
		{
			return;
		}
		if (checkingFlows.remove(flowNo) != null)
		{
			notifyStateChanged(flowNo, false);
		}
	}

	public static boolean isChecking(String flowNo)
	{
		if (DataType.IsNullOrEmpty(flowNo))
		{
			return false;
		}

		Long startedAt = checkingFlows.get(flowNo);
		clearIfExpired(flowNo, startedAt);
		return checkingFlows.containsKey(flowNo);
	}

	public static String resolveFlowNo(Entity en) throws Exception
	{
		if (en == null)
		{
			return null;
		}
		if (en instanceof Flow)
		{
			return ((Flow) en).getNo();
		}
		if (en.getRow() == null)
		{
			return null;
		}
		if (en.getRow().containsKey("FK_Flow"))
		{
			return en.GetValStrByKey("FK_Flow");
		}
		if (en.getRow().containsKey("FlowNo"))
		{
			return en.GetValStrByKey("FlowNo");
		}
		return null;
	}

	public static String resolveFlowNo(String paras)
	{
		if (DataType.IsNullOrEmpty(paras))
		{
			return null;
		}

		String[] items = paras.split("[@]", -1);
		for (String item : items)
		{
			if (DataType.IsNullOrEmpty(item) || item.contains("=") == false)
			{
				continue;
			}
			String[] kv = item.split("[=]", 2);
			if (kv.length != 2)
			{
				continue;
			}
			if (Objects.equals(kv[0], "FK_Flow") || Objects.equals(kv[0], "FlowNo"))
			{
				return kv[1].replace("~", "@");
			}
		}
		return null;
	}

	public static void assertDesignAllowed(String flowNo, String action)
	{
		if (DataType.IsNullOrEmpty(flowNo))
		{
			return;
		}
		if (isChecking(flowNo) == false)
		{
			return;
		}

		throw new RuntimeException("err@当前流程正在执行检查，请等待检查完成后再" + action + "。");
	}

	public static void assertDesignAllowed(Entity en, String action) throws Exception
	{
		assertDesignAllowed(resolveFlowNo(en), action);
	}

	public static void assertDesignAllowedByParas(String paras, String action)
	{
		assertDesignAllowed(resolveFlowNo(paras), action);
	}
}
