package bp.ccbill.askfrm;

public enum AskFrmStateDtl {
    /**
     * 下发
     */
    Release(-1),
    /**
     * 访问
     */
    Visit(0),
    /**
     * 草稿
     */
    Draft(1),
    /**
     * 提交-流程结束
     */
    Submit(2),
    /**
     * 运行中
     */
    Runing(3),
    /**
     * 正常结束
     */
    Over(8),
    /**
     * 强制结束
     */
    ForceOver(9);

    private final int value;

    AskFrmStateDtl(int value) {
        this.value = value;
    }

    public int getValue() {
        return value;
    }

    public static AskFrmStateDtl fromValue(int value) {
        for (AskFrmStateDtl state : values()) {
            if (state.value == value) {
                return state;
            }
        }
        return null;
    }
}
