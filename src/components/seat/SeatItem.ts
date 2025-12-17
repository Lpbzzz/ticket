import { Rect, Text, PointerEvent, Group } from "leafer-ui";
import { SEAT_HEIGHT, SEAT_WIDTH } from "@/constants/seat";
import type { SeatStatus } from "@/types/seat";

// ========= 视觉配置 =========

const SEAT_STYLE = {
  available: {
    color: "#32cd79",
    hoverOpacity: 0.75,
    cursor: "pointer",
  },
  selected: {
    color: "#1890ff",
    hoverOpacity: 0.85,
    cursor: "pointer",
  },
  occupied: {
    color: "#ff4d4f",
    hoverOpacity: undefined,
    cursor: "not-allowed",
  },
} as const;

// ========= 工具 =========

function withOpacity(hex: string, opacity: number) {
  const v = hex.replace("#", "");
  const r = parseInt(v.slice(0, 2), 16);
  const g = parseInt(v.slice(2, 4), 16);
  const b = parseInt(v.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

// ========= SeatItem =========

class SeatItem extends Group {
  private rect: Rect;
  private label: Text;

  private status: SeatStatus;
  private hovering = false;

  constructor(data: {
    x: number;
    y: number;
    id: string;
    code?: string;
    status?: SeatStatus;
  }) {
    super({ x: data.x, y: data.y });

    this.status = data.status ?? "available";

    // ===== 结构初始化 =====

    this.rect = new Rect({
      width: SEAT_WIDTH,
      height: SEAT_HEIGHT,
      cornerRadius: 4,
    });

    this.label = new Text({
      text: data.code ?? data.id,
      fontSize: 12,
      width: SEAT_WIDTH,
      height: SEAT_HEIGHT,
      textAlign: "center",
      verticalAlign: "middle",
      fill: "#fff",
    });

    this.add([this.rect, this.label]);

    // ===== 事件（只改临时态） =====

    this.on(PointerEvent.ENTER, () => {
      const style = SEAT_STYLE[this.status];
      if (!style.hoverOpacity) return; // disabled / occupied

      this.hovering = true;
      this.applyStyle();
    });

    this.on(PointerEvent.LEAVE, () => {
      if (!this.hovering) return;
      this.hovering = false;
      this.applyStyle();
    });

    // ===== 初始渲染 =====
    this.applyStyle();
  }

  // ===== 对外唯一状态入口 =====

  setStatus(status: SeatStatus) {
    this.status = status;
    this.hovering = false; // 状态切换时清理 hover
    this.applyStyle();
  }

  getStatus() {
    return this.status;
  }

  // ===== 样式统一出口（核心） =====

  private applyStyle() {
    const style = SEAT_STYLE[this.status];
    let fill: string = style.color;

    if (this.hovering && style.hoverOpacity) {
      fill = withOpacity(style.color, style.hoverOpacity);
    }

    this.rect.fill = fill;
    this.label.fill = "#fff";

    // cursor 统一从状态推导
    this.hoverStyle = { cursor: style.cursor };
  }
}

export default SeatItem;
