import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

/* ================= COMMENTARY ENGINE ================= */

const commentaryPool = {
  hit: [
    'What a glorious shot!',
    "That's going for runs!",
    'Beautiful timing!',
    'He has smashed it!',
  ],
  wicket: [
    "HE'S GONE! Clean bowled!",
    'Massive breakthrough!',
    'That’s a top-class delivery!',
  ],
  six: [
    "IT'S A SIX! OUT OF THE GROUND!",
    'That is monstrous!',
    'Absolutely demolished!',
  ],
  start: ['And we are LIVE from the stadium!', 'Match begins!'],
};

function speak(text: string) {
  const msg = new SpeechSynthesisUtterance(text);
  msg.rate = 1;
  window.speechSynthesis.speak(msg);
}

/* ================= CAREER SYSTEM ================= */

type Player = {
  name: string;
  skill: number;
  runs: number;
  wickets: number;
  level: number;
};

const defaultPlayer: Player = {
  name: 'YOU',
  skill: 60,
  runs: 0,
  wickets: 0,
  level: 1,
};

/* ================= 3D BALL ================= */

function Ball({ game }: any) {
  const ref = useRef<any>();

  useFrame(() => {
    if (!game.running) return;

    ref.current.position.x += 0.1 + game.speed;
    ref.current.position.y = Math.sin(ref.current.position.x * 0.3) * 0.5;

    /* HIT ZONE */
    if (ref.current.position.x > 5) {
      const success = Math.random() * 100 < game.player.skill;

      if (success) {
        const runs = Math.floor(Math.random() * 6 + 1);
        game.addRuns(runs);

        const msg =
          runs === 6
            ? commentaryPool.six[0]
            : commentaryPool.hit[
                Math.floor(Math.random() * commentaryPool.hit.length)
              ];

        speak(msg);

        resetBall(ref);
      } else {
        game.wicket();
        speak(commentaryPool.wicket[0]);
        resetBall(ref);
      }
    }
  });

  return (
    <mesh ref={ref} position={[-5, 1, 0]}>
      <sphereGeometry args={[0.2, 16, 16]} />
      <meshStandardMaterial color="red" />
    </mesh>
  );
}

function resetBall(ref: any) {
  ref.current.position.x = -5;
  ref.current.position.y = 1;
}

/* ================= STADIUM ================= */

function Stadium() {
  return (
    <>
      {/* ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color="#2ecc71" />
      </mesh>

      {/* pitch */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[5, 20]} />
        <meshStandardMaterial color="#d2b48c" />
      </mesh>
    </>
  );
}

/* ================= MAIN GAME ================= */

export default function App() {
  const [running, setRunning] = useState(false);

  const [player, setPlayer] = useState<Player>(defaultPlayer);

  const [score, setScore] = useState(0);
  const [wickets, setWickets] = useState(0);

  const [speed, setSpeed] = useState(0.05);

  const addRuns = (r: number) => {
    setScore((s) => s + r);
    setPlayer((p) => ({ ...p, runs: p.runs + r }));
  };

  const wicket = () => {
    setWickets((w) => w + 1);
    setPlayer((p) => ({ ...p, wickets: p.wickets + 1 }));

    if (wickets + 1 >= 5) {
      setRunning(false);
      speak('ALL OUT! MATCH OVER!');
    }
  };

  const start = () => {
    setRunning(true);
    speak(commentaryPool.start[0]);
  };

  /* LEVEL SYSTEM */
  useEffect(() => {
    if (score > 30) setSpeed(0.08);
    if (score > 60) setSpeed(0.12);
    if (score > 100) setSpeed(0.16);
  }, [score]);

  return (
    <div style={{ height: '100vh', background: '#000', color: '#fff' }}>
      {/* HUD */}
      <div
        style={{
          padding: 10,
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <div>
          🏏 SCORE: {score} | WICKETS: {wickets}/5
        </div>

        <div>
          👤 LEVEL: {player.level} | SKILL: {player.skill}
        </div>

        <button onClick={start} style={{ padding: 10 }}>
          START MATCH
        </button>
      </div>

      {/* GAME WORLD */}
      <Canvas camera={{ position: [0, 5, 10], fov: 50 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 10, 5]} />

        <Stadium />

        {running && (
          <Ball
            game={{
              running,
              speed,
              player,
              addRuns,
              wicket,
            }}
          />
        )}

        <OrbitControls />
      </Canvas>

      {/* CAREER PANEL */}
      <div style={{ padding: 10 }}>
        <h3>🏆 CAREER MODE</h3>
        <p>Runs: {player.runs}</p>
        <p>Wickets: {player.wickets}</p>
        <p>
          Progress:{' '}
          {player.runs > 50
            ? 'STATE LEVEL PLAYER'
            : player.runs > 100
            ? 'NATIONAL CONTENDER'
            : 'ROOKIE'}
        </p>
      </div>
    </div>
  );
}
