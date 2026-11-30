import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Interactive,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
const ink = "#302b27",
  paper = "#f6f3e9",
  accent = "#d47764";
const box: React.CSSProperties = {
  border: `2px solid ${ink}`,
  borderRadius: 10,
  boxShadow: "1px 1px 0 #655f51",
};
const tween = (t: number, a: number, b: number, x: number, y: number) =>
  interpolate(t, [a, b], [x, y], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 0.8, 0.25, 1),
  });
const art = ["night", "ramen", "fox", "dance"],
  names = ["夜景.mp4", "拉面.mp4", "柴犬.mov", "小克蹦迪.mp4"];
const Picture = ({
  id,
  style = {},
}: {
  id: number;
  style?: React.CSSProperties;
}) => (
  <Img
    src={staticFile(`${art[id]}.png`)}
    style={{ width: "100%", height: "100%", objectFit: "cover", ...style }}
  />
);
const Assistant = ({
  x,
  y,
  t,
  arm,
}: {
  x: number;
  y: number;
  t: number;
  arm?: [number, number];
}) => (
  <svg
    style={{
      position: "absolute",
      left: 0,
      top: 0,
      width: 1280,
      height: 720,
      overflow: "visible",
      pointerEvents: "none",
    }}
  >
    {arm && (
      <>
        <path
          d={`M${x + 44} ${y + 30} Q${x + 85} ${y + 20} ${arm[0]} ${arm[1]}`}
          fill="none"
          stroke={ink}
          strokeWidth="13"
        />
        <path
          d={`M${x + 44} ${y + 30} Q${x + 85} ${y + 20} ${arm[0]} ${arm[1]}`}
          fill="none"
          stroke={accent}
          strokeWidth="8"
        />
        <circle
          cx={arm[0]}
          cy={arm[1]}
          r="7"
          fill={accent}
          stroke={ink}
          strokeWidth="2"
        />
      </>
    )}
    <g
      transform={`translate(${x},${y + Math.sin(t * 13) * 2}) rotate(${Math.sin(t * 4) * 2},40,30)`}
      stroke={ink}
      strokeWidth="2.4"
      strokeLinejoin="round"
    >
      <path
        d="M12 53 L12 75 L23 75 L23 53 M52 53 L52 75 L63 75 L63 53 M2 23 H-8 V36 H2 M76 23 H86 V36 H76"
        fill={accent}
      />
      <path d="M0 0 Q36 -3 77 0 L78 55 Q42 58 1 55 Z" fill={accent} />
      <path
        d="M26 16 Q29 10 32 16 M48 16 Q51 10 54 16 M32 32 Q40 42 49 32"
        fill="none"
      />
      <path d="M21 0 L32 -5 L30 0 L46 -5 L43 0 L57 -4" fill={ink} />
      <ellipse cx="18" cy="32" rx="7" ry="3" fill="#e68c8c" stroke="none" />
      <ellipse cx="61" cy="32" rx="7" ry="3" fill="#e68c8c" stroke="none" />
    </g>
  </svg>
);
const MediaBin = ({ t }: { t: number }) => {
  const tab = t < 7 ? 0 : t < 11 ? 1 : 2;
  return (
    <div
      style={{
        position: "absolute",
        left: 25,
        top: 68,
        width: 255,
        height: 315,
        padding: 10,
        ...box,
        background: "#faf8f1",
      }}
    >
      <div style={{ display: "flex", gap: 5, marginBottom: 12 }}>
        {["素材", "转场", "文字"].map((s, i) => (
          <div
            key={s}
            style={{
              ...box,
              borderRadius: 5,
              flex: 1,
              textAlign: "center",
              background: tab === i ? "#f2d56e" : "#f9f6ee",
              height: 27,
              fontSize: 21,
            }}
          >
            {s}
          </div>
        ))}
      </div>
      {tab === 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "12px 10px",
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div key={i}>
              <div
                style={{
                  height: 66,
                  overflow: "hidden",
                  ...box,
                  borderRadius: 6,
                }}
              >
                <Picture id={i} />
              </div>
              <div style={{ fontSize: 13, textAlign: "center" }}>
                {names[i]}
              </div>
            </div>
          ))}
          {[0, 1].map((i) => (
            <div
              key={"add" + i}
              style={{
                height: 65,
                border: "2px dashed #d4ccbd",
                borderRadius: 7,
                textAlign: "center",
                color: "#b3ad9e",
                fontSize: 34,
              }}
            >
              +<div style={{ fontSize: 13 }}>导入素材</div>
            </div>
          ))}
        </div>
      ) : tab === 1 ? (
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}
        >
          {["旋转", "翻页", "故障", "缩放", "滑动", "溶解"].map((s, i) => (
            <div key={s} style={{ textAlign: "center", fontSize: 17 }}>
              <div
                style={{
                  ...box,
                  borderRadius: 6,
                  height: 62,
                  background: [
                    "#e0d6ef",
                    "#d9efe2",
                    "#f2d3dd",
                    "#d5e8ed",
                    "#f8e9bb",
                    "#e8e4da",
                  ][i],
                  fontSize: 37,
                  paddingTop: 8,
                }}
              >
                {["◎", "▤", "▣", "⊕", "▹", "▧"][i]}
              </div>
              {s}
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {["前方高能", "好耶～", "霓虹 NEON"].map((s, i) => (
            <div
              key={s}
              style={{
                ...box,
                height: 74,
                display: "grid",
                placeItems: "center",
                background: ["#fff5d7", "#f9e3eb", "#30283e"][i],
                color: ["#ead16b", "#ce7e9b", "#e7cafb"][i],
                fontSize: 26,
                fontWeight: 700,
                textShadow:
                  i === 0
                    ? "2px 2px #302b27"
                    : i === 2
                      ? "0 0 6px #e8c7f9"
                      : "none",
              }}
            >
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
const Phone = ({ t, final = false }: { t: number; final?: boolean }) => {
  const idx = final
    ? Math.floor((t - 26) / 0.85 + 4) % 4
    : t < 6
      ? 0
      : t < 11
        ? 1
        : t < 15
          ? 2
          : 3;
  return (
    <div
      style={{
        position: "absolute",
        left: final ? 455 : 544,
        top: final ? 131 : 71,
        width: final ? 286 : 194,
        height: final ? 452 : 295,
        background: "#24201f",
        border: "4px solid #302b27",
        borderRadius: final ? 39 : 27,
        boxShadow: "3px 3px 0 #8e867c",
        padding: 9,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "100%",
          borderRadius: 22,
          overflow: "hidden",
          position: "relative",
          background: "#a4d8ce",
        }}
      >
        <Picture
          id={idx}
          style={{
            scale: String(idx === 3 ? 1 + 0.025 * Math.sin(t * 4) : 1.02),
            filter: idx === 3 && t > 17 && t < 19 ? "saturate(1.6)" : "none",
          }}
        />
        {idx === 2 && t >= 12 && (
          <div
            style={{
              position: "absolute",
              left: 4,
              right: 4,
              top: "60%",
              textAlign: "center",
              fontWeight: 900,
              fontSize: final ? 30 : 20,
              color: "#f2cf58",
              WebkitTextStroke: "1px #32291d",
              textShadow: "2px 3px #241d19",
            }}
          >
            前方高能预警
          </div>
        )}
        {idx === 3 && (
          <div
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {Array.from({ length: 12 }, (_, i) => (
              <span
                key={i}
                style={{
                  position: "absolute",
                  left: `${(i * 37) % 96}%`,
                  top: `${(i * 23 + t * 7) % 96}%`,
                  fontSize: i % 3 === 0 ? 22 : 13,
                  color: "#fff4b4",
                  opacity: 0.4 + 0.6 * Math.abs(Math.sin(t * 3 + i)),
                }}
              >
                ✧
              </span>
            ))}
          </div>
        )}
        {final && (
          <>
            <div
              style={{
                position: "absolute",
                right: 10,
                top: "32%",
                color: "#fff",
                fontSize: 21,
                lineHeight: 2,
                textAlign: "center",
              }}
            >
              ♥<br />☏<br />➤
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 14,
                left: 12,
                color: "white",
                fontSize: 16,
                textShadow: "1px 1px #333",
              }}
            >
              @小克 · Opus 5.5
              <br />
              <span style={{ fontSize: 12 }}>#AI剪辑 #卡点 #code2video</span>
            </div>
          </>
        )}
      </div>
      <div
        style={{
          position: "absolute",
          left: "42%",
          top: 13,
          width: "20%",
          height: 9,
          borderRadius: 20,
          background: "#252120",
        }}
      />
    </div>
  );
};
const Adjustment = ({ t }: { t: number }) => {
  const amounts = [
    tween(t, 15, 17, 0, 0.7),
    t < 18 ? tween(t, 17, 18, 0.33, 1) : tween(t, 18, 19, 1, 0.4),
    tween(t, 19, 21, 0, 0.6),
    tween(t, 23, 25, 0.5, 0.65),
  ];
  return (
    <div
      style={{
        position: "absolute",
        left: 999,
        top: 69,
        width: 255,
        height: 315,
        ...box,
        padding: 16,
        background: "#fbf9f2",
      }}
    >
      <div
        style={{
          fontSize: 25,
          borderBottom: "1px solid #b4ac9d",
          paddingBottom: 6,
        }}
      >
        调整 ✧
      </div>
      {["闪光", "饱和度", "缩放冲击", "速度"].map((s, i) => (
        <div key={s} style={{ marginTop: 14 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 20,
            }}
          >
            <span>{s}</span>
            <span style={{ fontSize: 16 }}>
              {i === 3
                ? `${(1 + amounts[i] * 0.3).toFixed(1)}x`
                : `${Math.round(i === 1 ? 70 + amounts[i] * 90 : amounts[i] * 100)}%`}
            </span>
          </div>
          <div
            style={{
              position: "relative",
              height: 8,
              border: `1.5px solid ${ink}`,
              background: "#e9e5d9",
              borderRadius: 9,
              marginTop: 8,
            }}
          >
            <div
              style={{
                width: `${amounts[i] * 100}%`,
                background: i === 1 && t > 17 && t < 19 ? "#ea5a78" : "#8ec7b7",
                height: "100%",
                borderRadius: 8,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: `calc(${amounts[i] * 100}% - 9px)`,
                top: -6,
                width: 18,
                height: 18,
                borderRadius: "50%",
                border: `2px solid ${ink}`,
                background: "#fffdf3",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
const Timeline = ({ t }: { t: number }) => {
  const count = t < 2.8 ? 0 : t < 3.5 ? 1 : t < 4.3 ? 2 : t < 5 ? 3 : 4;
  const play =
    t < 6
      ? tween(t, 2.8, 6, 0, 230)
      : t < 15
        ? tween(t, 6, 15, 230, 480)
        : tween(t, 15, 25, 480, 1030);
  return (
    <div
      style={{
        position: "absolute",
        left: 25,
        top: 394,
        width: 1229,
        height: 306,
        ...box,
        background: "linear-gradient(#faf8f3,#f2efe7)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 38,
          right: 12,
          borderBottom: "2px solid #9a9387",
          height: 2,
        }}
      />
      {Array.from({ length: 17 }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 70 + i * 70,
            top: 8,
            color: "#7e776c",
            fontSize: 14,
          }}
        >
          {`0:${String(i).padStart(2, "0")}`}
          <div
            style={{
              height: 16,
              borderLeft: "1px solid #8a8378",
              marginTop: 5,
            }}
          />
        </div>
      ))}
      {["T", "▶", "♪"].map((s, i) => (
        <div
          key={s}
          style={{
            position: "absolute",
            left: 10,
            top: [49, 89, 170][i],
            width: 40,
            height: [28, 67, 44][i],
            ...box,
            borderRadius: 7,
            background: ["#fcf0c3", "#dcefe4", "#e9e1f0"][i],
            fontSize: 26,
            textAlign: "center",
            paddingTop: i === 1 ? 14 : 0,
          }}
        >
          {s}
        </div>
      ))}
      {t >= 11.5 && (
        <div
          style={{
            position: "absolute",
            left: 400,
            top: 60,
            width: 230,
            height: 28,
            ...box,
            borderRadius: 5,
            background: "#efd46d",
            fontSize: 17,
          }}
        >
          T 前方高能预警
        </div>
      )}
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 70 + i * 210,
            top: 102,
            width: 210,
            height: 75,
            ...box,
            borderRadius: 5,
            overflow: "hidden",
            background: "#ddd",
          }}
        >
          <div style={{ display: "flex", height: "100%" }}>
            {[0, 1, 2].map((j) => (
              <div key={j} style={{ width: 70, height: "100%" }}>
                <Picture id={i} />
              </div>
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              left: 5,
              top: 4,
              background: "#fff9ed",
              padding: "1px 6px",
              fontSize: 12,
              borderRadius: 5,
            }}
          >
            {names[i]}
          </div>
        </div>
      ))}
      {t >= 5 && (
        <div
          style={{
            position: "absolute",
            left: 70,
            top: 191,
            width: t < 6 ? tween(t, 5, 5.5, 30, 1110) : 1110,
            height: 39,
            ...box,
            borderRadius: 4,
            background: "#ded4ed",
            overflow: "hidden",
          }}
        >
          <span
            style={{
              position: "absolute",
              left: 7,
              top: 0,
              fontSize: 13,
              background: "#f7f2e8",
              zIndex: 1,
            }}
          >
            ♪ bgm_小克.wav
          </span>
          <svg width="1110" height="38">
            {Array.from({ length: 280 }, (_, i) => (
              <path
                key={i}
                d={`M${i * 4} ${21 - (3 + Math.abs(Math.sin(i * 0.71) * Math.sin(i * 0.13)) * 13)}v${6 + Math.abs(Math.sin(i * 0.71) * Math.sin(i * 0.13)) * 26}`}
                stroke="#9d8bc1"
                strokeWidth="2"
              />
            ))}
          </svg>
        </div>
      )}
      {t >= 7 &&
        [280, 490, 700].map((x, i) => (
          <div
            key={x}
            style={{
              position: "absolute",
              left: x - 12,
              top: 122,
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "#f8f6ea",
              border: `2px solid ${ink}`,
              textAlign: "center",
              fontSize: 22,
            }}
          >
            {["◎", "▤", "▧"][i]}
          </div>
        ))}
      {t > 21 &&
        Array.from(
          { length: Math.min(42, Math.floor((t - 21) * 15)) },
          (_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 73 + i * 26,
                top: 239,
                color: "#c2a643",
                fontSize: 17,
              }}
            >
              ▽
            </div>
          ),
        )}
      <div
        style={{
          position: "absolute",
          left: 70 + play,
          top: 26,
          height: 230,
          borderLeft: "2px solid #c86a7b",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -9,
            top: -14,
            width: 18,
            height: 18,
            background: "#c65b72",
            border: `2px solid ${ink}`,
            clipPath: "polygon(0 0,100% 0,100% 60%,50% 100%,0 60%)",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 14,
          left: 20,
          color: "#aaa394",
          fontSize: 17,
        }}
      >
        − ───○──── ＋
      </div>
    </div>
  );
};
const Callout = ({ t }: { t: number }) => {
  let words = "",
    color = "#85bdaf",
    x = 330,
    y = 230;
  if (t > 6.1 && t < 7.5) {
    words = "刷！";
    color = "#eaa3b9";
    x = 720;
    y = 340;
  }
  if (t > 9.1 && t < 10.6) {
    words = "空心入网！";
    x = 306;
    y = 280;
  }
  if (t > 12.7 && t < 13.8) {
    words = "已修正";
    x = 770;
    y = 180;
  }
  if (t > 16 && t < 17.5) {
    words = "闪光：安排！";
    color = "#ecd270";
    x = 735;
    y = 90;
  }
  if (t > 17.5 && t < 19) {
    words = "饱和度：拉满";
    color = "#df5f9a";
    x = 665;
    y = 83;
  }
  if (t > 21.4 && t < 23) {
    words = "踩点！踩点！";
    x = 360;
    y = 260;
  }
  return words ? (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        color,
        fontSize: 42,
        fontWeight: 900,
        rotate: "-5deg",
        WebkitTextStroke: `1.5px ${ink}`,
        textShadow: `3px 4px ${ink}`,
      }}
    >
      {words}
    </div>
  ) : null;
};

// Props remain ordinary geometry; no timers or CSS animations are used.
const ActionEffects = ({ t }: { t: number }) => {
  const dropping = t > 2.55 && t < 5.1;
  const item = Math.min(3, Math.floor((t - 2.55) / 0.64));
  const progress = ((t - 2.55) % 0.64) / 0.64;
  return (
    <>
      {dropping && (
        <div
          style={{
            position: "absolute",
            left: tween(progress, 0, 1, item % 2 ? 190 : 80, 150 + item * 210),
            top:
              tween(progress, 0, 1, item < 2 ? 145 : 240, 490) -
              60 * Math.sin(progress * Math.PI),
            width: 106,
            height: 67,
            ...box,
            overflow: "hidden",
            rotate: `${-12 + progress * 18}deg`,
            boxShadow: "3px 6px 0 #302b2733",
          }}
        >
          <Picture id={item} />
        </div>
      )}
      {t > 6 && t < 6.8 && (
        <svg
          style={{
            position: "absolute",
            left: 480,
            top: 440,
            width: 150,
            height: 100,
            rotate: `${tween(t, 6, 6.8, -20, 12)}deg`,
          }}
          viewBox="0 0 150 100"
        >
          <g stroke={ink} strokeWidth="3" fill="#f5f0df">
            <circle cx="27" cy="24" r="17" />
            <circle cx="27" cy="76" r="17" />
            <path d="M40 29L132 81L60 48L42 70L132 10L60 48Z" />
            <circle cx="60" cy="48" r="6" fill="#d8caaa" />
          </g>
        </svg>
      )}
      {t > 9.9 && t < 10.8 && (
        <svg
          style={{
            position: "absolute",
            left: 553,
            top: 80,
            width: 176,
            height: 270,
            pointerEvents: "none",
          }}
          viewBox="0 0 176 270"
        >
          <path
            d={`M176 0 L${tween(t, 9.9, 10.8, 170, 0)} 270 Q${tween(t, 9.9, 10.8, 176, 30)} 120 176 0Z`}
            fill="#fff9e6"
            stroke={ink}
            strokeWidth="2"
          />
        </svg>
      )}
    </>
  );
};
export const EditorFilm = () => {
  const frame = useCurrentFrame(),
    { fps } = useVideoConfig(),
    t = frame / fps;
  const enter = tween(t, 0.25, 1.2, 0, 1),
    end = tween(t, 25.3, 26.2, 0, 1);
  const zoom = interpolate(
    t,
    [0, 5.8, 6.4, 10.8, 11.3, 14.8, 15.3, 19.8, 20.8],
    [1, 1, 1.23, 1.23, 1.13, 1.13, 1.4, 1.4, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.22, 0.8, 0.25, 1),
    },
  );
  const ox = `${tween(t, 10.8, 11.3, 0, 42) + tween(t, 14.8, 15.3, 0, 51)}% ${tween(t, 14.8, 15.3, 50, 0)}%`;
  let ax = tween(t, 1.8, 3, 150, 180),
    ay = 410;
  if (t > 5) ax = tween(t, 5, 7, 180, 500);
  if (t > 7 && t < 11) ax = 190;
  if (t >= 11 && t < 15) ax = tween(t, 11, 14, 350, 400);
  if (t >= 15) {
    ax = tween(t, 15, 25, 420, 1010);
    ay = 430;
  }
  let arm: [number, number] | undefined;
  if (t > 2.5 && t < 4.7)
    arm = [tween(t, 2.5, 4.7, 85, 225), tween(t, 2.5, 4.7, 150, 235)];
  if (t > 7.2 && t < 10.8) arm = [t < 9 ? 95 : 220, t < 9 ? 180 : 145];
  if (t > 15.2 && t < 20.3)
    arm = [
      t < 17.4 ? 1188 : t < 19 ? 1224 : 1120,
      t < 17.4 ? 155 : t < 19 ? 217 : 277,
    ];
  if (t > 23 && t < 25) arm = [1155, 337];
  return (
    <AbsoluteFill
      style={{
        backgroundColor: paper,
        color: ink,
        fontFamily: '"WenKai", KaiTi, STKaiti, cursive',
        overflow: "hidden",
      }}
    >
      <style>{`@font-face{font-family:WenKai;src:url('${staticFile("handwriting.ttf")}')}*{box-sizing:border-box;paint-order:stroke fill}`}</style>
      <Audio src={staticFile("soundtrack.m4a")} />
      <div
        style={{
          position: "absolute",
          inset: 9,
          ...box,
          borderRadius: 15,
          boxShadow: "inset 0 0 0 4px #f8f5ec, inset 0 0 0 5px #9b9587",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          scale: String(zoom),
          transformOrigin: ox,
          opacity: 1 - end * 0.76,
        }}
      >
        <Interactive.Div
          name="Editor title bar"
          style={{
            position: "absolute",
            left: 25,
            top: 16,
            width: 1229,
            height: 43,
            ...box,
            borderRadius: 9,
            background: "#fbf9f2",
            display: "flex",
            alignItems: "center",
            padding: "0 12px",
            gap: 10,
          }}
        >
          <span style={{ color: "#cc7e8c" }}>●</span>
          <span style={{ color: "#c9b96f" }}>●</span>
          <span style={{ color: "#81ad9a" }}>●</span>
          <span style={{ fontSize: 19 }}>
            ▣ 小克剪辑_最终版_打死不改(3).mp4
          </span>
          <span
            style={{
              position: "absolute",
              left: 540,
              background: "#36322e",
              color: "#fffaf0",
              padding: "3px 20px",
              borderRadius: 5,
              fontSize: 21,
            }}
          >
            00:00:{String(Math.floor(t)).padStart(2, "0")}:00
          </span>
          <span style={{ marginLeft: "auto", color: "#aaa18e", fontSize: 14 }}>
            · 已自动保存
          </span>
          <span style={{ ...box, padding: "1px 11px", marginLeft: 100 }}>
            1080p
          </span>
          <span
            style={{
              ...box,
              background: "#92c5b9",
              color: "white",
              padding: "3px 46px",
              fontSize: 21,
            }}
          >
            ↥ 导出
          </span>
        </Interactive.Div>
        <div style={{ opacity: enter }}>
          <MediaBin t={t} />
          <Adjustment t={t} />
          <Phone t={t} />
          <div
            style={{
              position: "absolute",
              left: 600,
              top: 369,
              fontSize: 20,
              color: "#797369",
            }}
          >
            ◂ ⏸ ▸
          </div>
          <Timeline t={t} />
          <ActionEffects t={t} />
          <Assistant x={ax} y={ay} t={t} arm={arm} />
          <Callout t={t} />
        </div>
        {t > 13.4 && t < 14.7 && (
          <div
            style={{
              position: "absolute",
              left: 210,
              top: 490,
              ...box,
              padding: "20px 35px",
              background: "#fffdf6",
              fontFamily: "Arial",
              fontWeight: 700,
              fontSize: 40,
              boxShadow: "0 10px 0 #bdb5a7,0 12px 0 #302b27",
            }}
          >
            Ctrl+Z
          </div>
        )}
        {t > 24 && (
          <div
            style={{
              position: "absolute",
              right: 42,
              top: 23,
              background: "#e8ce69",
              fontSize: 19,
            }}
          >
            渲染中 {Math.min(99, Math.floor(tween(t, 24, 25.3, 0, 99)))}%
          </div>
        )}
      </div>
      {t > 25.3 && (
        <div style={{ opacity: end, position: "absolute", inset: 0 }}>
          <Phone t={t} final />
          <Interactive.Div
            name="Closing note"
            style={{
              position: "absolute",
              left: 65,
              top: 170,
              width: 345,
              height: 316,
              padding: 28,
              ...box,
              borderRadius: 7,
              background: "#fffef7",
              rotate: "-2deg",
              translate: `${tween(t, 25.3, 26.2, -50, 0)}px 0px`,
              fontSize: 34,
              lineHeight: 1.8,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: -10,
                left: 125,
                width: 94,
                height: 20,
                background: "#e8c452",
                opacity: 0.8,
              }}
            />
            30 秒剪完，
            <div
              style={{
                fontSize: 47,
                marginTop: 12,
                opacity: tween(t, 28, 28.5, 0, 1),
              }}
            >
              Opus 5.5
              <div style={{ height: 3, background: "#d37969", width: "90%" }} />
            </div>
          </Interactive.Div>
          <Assistant x={1000} y={490} t={t} />
          {t > 28.5 && (
            <div
              style={{
                position: "absolute",
                left: 486,
                top: 270,
                color: "#f0cd60",
                fontSize: 39,
                fontWeight: 900,
                WebkitTextStroke: "1px #302b27",
                textShadow: "2px 3px #302b27",
              }}
            >
              拿捏了！
            </div>
          )}
        </div>
      )}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          opacity: 0.055,
        }}
      >
        <filter id="paper">
          <feTurbulence baseFrequency=".72" numOctaves="3" seed="12" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#paper)" />
      </svg>
    </AbsoluteFill>
  );
};
