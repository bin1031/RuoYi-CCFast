package bp.ccbill.askfrm;

public enum AskFrmState {
    /**
     * 设计中
     */
    Design(0),
    /**
     * 运行中
     */
    Runing(1),
    /**
     * 结束
     */
    Over(2),
    /**
     * 强制结束
     */
    ForceOver(3);

    private final int value;

    AskFrmState(int value) {
        this.value = value;
    }

    public int getValue() {
        return value;
    }

    public static AskFrmState fromValue(int value) {
        for (AskFrmState state : values()) {
            if (state.value == value) {
                return state;
            }
        }
        return null;
    }
}
