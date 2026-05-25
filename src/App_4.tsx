import React, { useEffect, useMemo, useRef, useState } from 'react';

type Pos = { x: number; y: number };

const SIZE = 5;

const creatures = ['👻', '🧟‍♂️', '🤡', '💀', '👁️'];

function randPos(): Pos {
  return {
    x: Math.floor(Math.random() * SIZE),
    y: Math.floor(Math.random() * SIZE),
  };
}

/* ================= SOUND ENGINE (NO FILES NEEDED) ================= */
function playSound(type: 'hit' | 'level' | 'key') {
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();

  const o = ctx.createOscillator();
  const g = ctx.createGain();

  o.connect(g);
  g.connect(ctx.destination);

  if (type === 'hit') {
    o.frequency.value = 120;
    g.gain.value = 0.2;
    o.type = 'sawtooth';
  }

  if (type === 'level') {
    o.frequency.value = 600;
    g.gain.value = 0.15;
    o.type = 'sine';
  }

  if (type === 'key') {
    o.frequency.value = 900;
    g.gain.value = 0.1;
    o.type = 'triangle';
  }

  o.start();
  setTimeout(() => {
    o.stop();
    ctx.close();
  }, 150);
}

/* ================= COMPONENT ================= */
export default function App() {
  const [player, setPlayer] = useState<Pos>({ x: 0, y: 0 });
  const [key, setKey] = useState<Pos>(randPos());
  const [hasKey, setHasKey] = useState(false);
  const [level, setLevel] = useState(1);

  const [msg, setMsg] = useState('Find key 🔑 and escape 🚪s');

  const [shake, setShake] = useState(false);
  const [flash, setFlash] = useState(false);

  const [obstacles, setObstacles] = useState<
    { x: number; y: number; icon: string; phase: number }[]
  >([]);

  /* ================= OBSTACLES ================= */
  const generateObstacles = () => {
    const count = 3 + level;

    const forbidden = new Set<string>();

    // Helper to mark a cell + its adjacent cells
    const blockZone = (x: number, y: number) => {
      const dirs = [
        [0, 0],
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ];

      dirs.forEach(([dx, dy]) => {
        const nx = x + dx;
        const ny = y + dy;

        if (nx >= 0 && nx < SIZE && ny >= 0 && ny < SIZE) {
          forbidden.add(`${nx},${ny}`);
        }
      });
    };

    // 🚪 Protect EXIT + surrounding tiles
    blockZone(0, 0);

    // 🔑 Protect KEY + surrounding tiles
    blockZone(key.x, key.y);

    const obs: { x: number; y: number; icon: string; phase: number }[] = [];

    while (obs.length < count) {
      const p = randPos();
      const keyStr = `${p.x},${p.y}`;

      if (forbidden.has(keyStr)) continue;

      obs.push({
        ...p,
        icon: creatures[Math.floor(Math.random() * creatures.length)],
        phase: Math.random() * Math.PI * 2,
      });

      // also prevent stacking obstacles
      forbidden.add(keyStr);
    }

    setObstacles(obs);
  };

  useEffect(() => {
    generateObstacles();
  }, [level]);

  /* ================= PLAYER MOVE ================= */
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      setPlayer((p) => {
        let np = { ...p };

        if (e.key === 'ArrowUp') np.y--;
        if (e.key === 'ArrowDown') np.y++;
        if (e.key === 'ArrowLeft') np.x--;
        if (e.key === 'ArrowRight') np.x++;

        np.x = Math.max(0, Math.min(SIZE - 1, np.x));
        np.y = Math.max(0, Math.min(SIZE - 1, np.y));

        return np;
      });
    };

    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, []);

  /* ================= KEY ================= */
  useEffect(() => {
    if (player.x === key.x && player.y === key.y && !hasKey) {
      setHasKey(true);
      setMsg('RUN! EXIT OPEN 🚪');
      playSound('key');
    }
  }, [player]);

  /* ================= EXIT ================= */
  useEffect(() => {
    if (hasKey && player.x === 0 && player.y === 0) {
      setLevel((l) => l + 1);
      setPlayer({ x: 0, y: 0 });
      setHasKey(false);
      setKey(randPos());
      setMsg('LEVEL UP 😈 monsters stronger!');

      playSound('level');
    }
  }, [player, hasKey]);

  /* ================= COLLISION ================= */
  useEffect(() => {
    obstacles.forEach((o) => {
      if (o.x === player.x && o.y === player.y) {
        setShake(true);
        setFlash(true);

        setTimeout(() => setShake(false), 400);
        setTimeout(() => setFlash(false), 250);

        setMsg('💀 HIT BY HORROR ENTITY!');

        setLevel((l) => Math.max(1, l - 1));
        setPlayer({ x: 0, y: 0 });
        setHasKey(false);

        playSound('hit');
      }
    });
  }, [player, obstacles]);

  /* ================= ANIMATION LOOP ================= */
  const animatedObstacles = useMemo(() => {
    return obstacles.map((o) => ({
      ...o,
      offsetY: Math.sin(Date.now() / 300 + o.phase) * 4,
    }));
  }, [obstacles]);

  return (
    <div
      style={{
        ...styles.page,
        ...(shake ? styles.shake : {}),
        ...(flash ? styles.flash : {}),
      }}
    >
      <h1 style={styles.title}>👻 Horror Escape Game</h1>

      <p style={styles.info}>
        Level: {level} | {msg}
      </p>

      {/* GRID */}
      <div style={styles.grid}>
        {Array.from({ length: SIZE }).map((_, y) =>
          Array.from({ length: SIZE }).map((_, x) => {
            const isPlayer = player.x === x && player.y === y;
            const isKey = key.x === x && key.y === y && !hasKey;

            const obs = animatedObstacles.find((o) => o.x === x && o.y === y);

            return (
              <div key={`${x}-${y}`} style={styles.cell}>
                {/* PLAYER */}
                {isPlayer && <div style={styles.player}>🧑</div>}

                {/* KEY */}
                {isKey && <div style={styles.key}>🔑</div>}

                {/* EXIT */}
                {x === 0 && y === 0 && <div style={styles.exit}>🚪</div>}

                {/* OBSTACLE (ANIMATED) */}
                {obs && (
                  <div
                    onClick={(e) => {
                      e.stopPropagation();

                      // remove obstacle
                      setObstacles((prev) =>
                        prev.filter((o) => !(o.x === x && o.y === y))
                      );

                      // optional feedback
                      setMsg('💥 Monster destroyed!');
                      playSound('key'); // reuse light sound
                    }}
                    style={{
                      ...styles.enemy,
                      cursor: 'pointer',
                      userSelect: 'none',
                      transform: `translateY(${obs.offsetY}px) scale(${
                        1 + Math.sin(Date.now() / 200 + obs.phase) * 0.1
                      })`,
                    }}
                  >
                    {obs.icon}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <p style={styles.hint}>Avoid monsters 👻 collect key 🔑 reach exit 🚪</p>
    </div>
  );
}

/* ================= STYLES ================= */

const styles: any = {
  page: {
    minHeight: '100vh',
    background: 'radial-gradient(circle,#0f172a,#020617)',
    color: 'white',
    textAlign: 'center',
    fontFamily: 'Arial',
    padding: 20,
    transition: '0.2s',
  },

  shake: {
    animation: 'shake 0.2s infinite',
  },

  flash: {
    filter: 'brightness(2) contrast(1.5)',
  },

  title: {
    fontSize: 28,
    textShadow: '0 0 10px red',
  },

  info: {
    color: '#fbbf24',
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 70px)',
    justifyContent: 'center',
    gap: 6,
    marginTop: 20,
  },

  cell: {
    width: 70,
    height: 70,
    background: '#111827',
    border: '1px solid #1f2937',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  player: {
    fontSize: 24,
  },

  key: {
    fontSize: 22,
    animation: 'pulse 0.5s infinite',
  },

  exit: {
    fontSize: 20,
  },

  enemy: {
    fontSize: 26,
    position: 'absolute',
    transition: '0.2s',
    textShadow: '0 0 10px red',
  },

  hint: {
    marginTop: 15,
    color: '#94a3b8',
  },
};

/* ================= GLOBAL ANIMATIONS ================= */
const styleSheet = document.styleSheets[0];

styleSheet.insertRule(`
@keyframes shake {
  0% { transform: translate(0,0); }
  25% { transform: translate(2px,-2px); }
  50% { transform: translate(-2px,2px); }
  75% { transform: translate(2px,2px); }
  100% { transform: translate(0,0); }
}
`);

styleSheet.insertRule(`
@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}
`);
