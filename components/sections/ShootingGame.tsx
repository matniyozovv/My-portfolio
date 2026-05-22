"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Shield, Trophy, Zap, Minimize2, Award, ZapOff } from "lucide-react";

export default function ShootingGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(1200);
  const [hp, setHp] = useState(100);
  const [lvl, setLvl] = useState(1);
  const [isGameOver, setIsGameOver] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setHighScore(Number(localStorage.getItem("mansur_arcade_highscore") || "1200"));
    }
  }, []);

  // Sound Synth Generator (Web Audio API)
  const playSynthSound = (type: "laser" | "explosion" | "powerup" | "hit") => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === "laser") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(800, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
      } else if (type === "explosion") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(100, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(20, audioCtx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.35);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.35);
      } else if (type === "powerup") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(300, audioCtx.currentTime);
        osc.frequency.linearRampToValueAtTime(1200, audioCtx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.25);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.25);
      } else if (type === "hit") {
        osc.type = "square";
        osc.frequency.setValueAtTime(150, audioCtx.currentTime);
        osc.frequency.linearRampToValueAtTime(80, audioCtx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);
      }
    } catch (e) {
      // Ignored
    }
  };

  useEffect(() => {
    if (!isPlaying || isGameOver) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 700);
    let height = (canvas.height = 420);

    // Game state models
    let player = {
      x: width / 2,
      y: height - 50,
      width: 42,
      height: 38,
      speed: 7,
      score: 0,
      hp: 100,
      level: 1,
    };

    let keys: Record<string, boolean> = {};
    let bullets: Array<{ x: number; y: number; vx: number; vy: number; radius: number }> = [];
    let enemies: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      hp: number;
      maxHp: number;
      color: string;
      orbital?: boolean;
    }> = [];
    let particles: Array<{ x: number; y: number; vx: number; vy: number; size: number; alpha: number; color: string }> = [];
    let rewards: Array<{ x: number; y: number; size: number; vy: number; type: "heal" | "upgrade" }> = [];

    let shootCooldown = 0;
    let weaponLevel = 1;

    // Track mouse coordinates for reactive move
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const pointerX = e.clientX - rect.left;
      if (pointerX >= 0 && pointerX <= width) {
        player.x = pointerX;
      }
    };

    canvas.addEventListener("mousemove", handleMouseMove);

    const handleKeyDown = (e: KeyboardEvent) => {
      keys[e.key] = true;
      if (e.key === " " || e.key === "ArrowUp") {
        e.preventDefault();
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keys[e.key] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    // Spawn mechanism
    let spawnTimer = 0;

    const createExplosion = (x: number, y: number, color: string) => {
      playSynthSound("explosion");
      for (let i = 0; i < 12; i++) {
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 6,
          vy: (Math.random() - 0.5) * 6,
          size: Math.random() * 3.5 + 1.5,
          alpha: 1,
          color: color,
        });
      }
    };

    // Main Core Gameloop
    const loop = () => {
      // Clear canvas with subtle deep alpha trail for futuristic screen glow
      ctx.fillStyle = "rgba(11, 15, 25, 0.25)";
      ctx.fillRect(0, 0, width, height);

      // Keyboard Controls fallback
      if (keys["ArrowLeft"] || keys["a"]) player.x = Math.max(20, player.x - player.speed);
      if (keys["ArrowRight"] || keys["d"]) player.x = Math.min(width - 20, player.x + player.speed);

      // Draw starry galaxy backdrop
      ctx.fillStyle = "#fff";
      for (let i = 0; i < 8; i++) {
        if (Math.random() > 0.94) {
          ctx.fillRect(Math.random() * width, Math.random() * height, 1.5, 1.5);
        }
      }

      // Shoot
      shootCooldown--;
      if (shootCooldown <= 0) {
        shootCooldown = 15;
        playSynthSound("laser");
        if (weaponLevel === 1) {
          bullets.push({ x: player.x, y: player.y - 18, vx: 0, vy: -7, radius: 3 });
        } else if (weaponLevel === 2) {
          bullets.push({ x: player.x - 12, y: player.y - 10, vx: -1.2, vy: -7.5, radius: 3 });
          bullets.push({ x: player.x + 12, y: player.y - 10, vx: 1.2, vy: -7.5, radius: 3 });
        } else {
          bullets.push({ x: player.x - 15, y: player.y - 5, vx: -2.5, vy: -8, radius: 3.5 });
          bullets.push({ x: player.x, y: player.y - 20, vx: 0, vy: -8.5, radius: 3.5 });
          bullets.push({ x: player.x + 15, y: player.y - 5, vx: 2.5, vy: -8, radius: 3.5 });
        }
      }

      // Spawns
      spawnTimer++;
      const difficultyFactor = 1 + player.score / 1500;
      if (spawnTimer > Math.max(25, 75 - difficultyFactor * 8)) {
        spawnTimer = 0;
        const colorPalette = ["#ff017f", "#9d4edd", "#00f0ff"];
        const size = Math.random() * 20 + 20;
        enemies.push({
          x: Math.random() * (width - 40) + 20,
          y: -30,
          vx: (Math.random() - 0.5) * 2,
          vy: Math.random() * 1.5 + 1.2 + difficultyFactor * 0.4,
          size,
          maxHp: Math.ceil((size / 10) * difficultyFactor),
          hp: Math.ceil((size / 10) * difficultyFactor),
          color: colorPalette[Math.floor(Math.random() * colorPalette.length)],
          orbital: Math.random() > 0.7,
        });
      }

      // Player Visual Model (Glow jet drone)
      ctx.save();
      ctx.translate(player.x, player.y);

      // Jet exhaust trail glow
      const exhaustGradient = ctx.createLinearGradient(0, 15, 0, 35);
      exhaustGradient.addColorStop(0, "rgba(0, 240, 255, 0.9)");
      exhaustGradient.addColorStop(1, "rgba(255, 0, 127, 0)");
      ctx.fillStyle = exhaustGradient;
      ctx.beginPath();
      ctx.moveTo(-6, 12);
      ctx.lineTo(0, 32 + Math.random() * 6);
      ctx.lineTo(6, 12);
      ctx.closePath();
      ctx.fill();

      // Wing glow vector
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(-20, 10);
      ctx.lineTo(-6, 6);
      ctx.lineTo(0, 15);
      ctx.lineTo(6, 6);
      ctx.lineTo(20, 10);
      ctx.closePath();
      ctx.fillStyle = "rgba(0, 15, 30, 0.95)";
      ctx.strokeStyle = "#00f0ff";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.fill();

      // Pilot Cockpit Gem
      ctx.beginPath();
      ctx.arc(0, -2, 5, 0, Math.PI * 2);
      ctx.fillStyle = "#ff007f";
      ctx.fill();
      ctx.restore();

      // Update & Draw bullets
      bullets.forEach((b, bIdx) => {
        b.x += b.vx;
        b.y += b.vy;

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = "#00f0ff";
        ctx.shadowColor = "#00f0ff";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      });
      // Out of bounds cleanup
      bullets = bullets.filter((b) => b.y > -10 && b.x > -10 && b.x < width + 10);

      // Update & Draw enemies
      enemies.forEach((e, eIdx) => {
        if (e.orbital) {
          e.x += Math.sin(Date.now() / 300) * 1.5;
        }
        e.x += e.vx;
        e.y += e.vy;

        // Visual Hex Drones
        ctx.beginPath();
        ctx.moveTo(e.x, e.y - e.size / 2);
        ctx.lineTo(e.x + e.size / 2, e.y - e.size / 4);
        ctx.lineTo(e.x + e.size / 2, e.y + e.size / 4);
        ctx.lineTo(e.x, e.y + e.size / 2);
        ctx.lineTo(e.x - e.size / 2, e.y + e.size / 4);
        ctx.lineTo(e.x - e.size / 2, e.y - e.size / 4);
        ctx.closePath();
        ctx.fillStyle = "rgba(20, 10, 30, 0.8)";
        ctx.strokeStyle = e.color;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fill();

        // Inner glowing core
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size / 5, 0, Math.PI * 2);
        ctx.fillStyle = e.color;
        ctx.fill();

        // HP bar above enemy
        const barW = e.size * 0.9;
        ctx.fillStyle = "rgba(255,255,255,0.15)";
        ctx.fillRect(e.x - barW / 2, e.y - e.size / 2 - 8, barW, 3);
        ctx.fillStyle = e.color;
        ctx.fillRect(e.x - barW / 2, e.y - e.size / 2 - 8, barW * (e.hp / e.maxHp), 3);

        // Core Player Collision Check
        const distToPlayer = Math.hypot(e.x - player.x, e.y - player.y);
        if (distToPlayer < (e.size / 2 + 15)) {
          playSynthSound("hit");
          player.hp -= Math.ceil(e.size / 3);
          createExplosion(e.x, e.y, e.color);
          enemies.splice(eIdx, 1);
          setHp(Math.max(0, player.hp));

          if (player.hp <= 0) {
            setIsGameOver(true);
            setIsPlaying(false);
          }
        }

        // Bullet / Enemy Collision Check
        bullets.forEach((b, bIdx) => {
          const dist = Math.hypot(b.x - e.x, b.y - e.y);
          if (dist < (e.size / 2 + b.radius)) {
            bullets.splice(bIdx, 1);
            e.hp--;
            playSynthSound("hit");

            // Glow sparkles on hit
            particles.push({
              x: b.x,
              y: b.y,
              vx: (Math.random() - 0.5) * 3,
              vy: (Math.random() - 0.5) * 3 - 2,
              size: Math.random() * 2 + 1,
              alpha: 0.9,
              color: "#00f0ff",
            });

            if (e.hp <= 0) {
              createExplosion(e.x, e.y, e.color);
              enemies.splice(eIdx, 1);
              player.score += Math.ceil(e.size);
              setScore(player.score);

              // Update High Score right inside state
              if (player.score > highScore) {
                setHighScore(player.score);
                localStorage.setItem("mansur_arcade_highscore", String(player.score));
              }

              // Random Premium Powerup spawn
              if (Math.random() > 0.88) {
                rewards.push({
                   x: e.x,
                   y: e.y,
                   size: 14,
                   vy: 2.2,
                   type: Math.random() > 0.4 ? "upgrade" : "heal",
                });
              }
            }
          }
        });
      });

      // Keep only enemies within frame
      enemies = enemies.filter((e) => e.y < height + e.size);

      // Process rewards logic
      rewards.forEach((r, rIdx) => {
        r.y += r.vy;

        // Draw premium rotating gear shape
        ctx.save();
        ctx.translate(r.x, r.y);
        ctx.rotate(Date.now() / 250);
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          ctx.lineTo(Math.cos((i * Math.PI) / 3) * r.size, Math.sin((i * Math.PI) / 3) * r.size);
        }
        ctx.closePath();
        ctx.fillStyle = r.type === "upgrade" ? "#00f0ff" : "#ff007f";
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 1;
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Check Magnet Collide with jet
        const dist = Math.hypot(r.x - player.x, r.y - player.y);
        if (dist < 26) {
          playSynthSound("powerup");
          if (r.type === "upgrade") {
            weaponLevel = Math.min(3, weaponLevel + 1);
            // Quick point bonus too
            player.score += 250;
            setScore(player.score);
          } else {
            player.hp = Math.min(100, player.hp + 25);
            setHp(player.hp);
          }
          rewards.splice(rIdx, 1);
        }
      });
      rewards = rewards.filter((r) => r.y < height + 20);

      // Render micro particles
      particles.forEach((p, pIdx) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.025;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (p.alpha <= 0) {
          particles.splice(pIdx, 1);
        }
      });

      // Level logic
      let computedLvl = Math.floor(player.score / 1500) + 1;
      if (computedLvl > lvl) {
        setLvl(computedLvl);
        // Level-up reward sound
        playSynthSound("powerup");
      }

      animFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isPlaying, isGameOver, soundEnabled, highScore]);

  const handleStartGame = () => {
    setScore(0);
    setHp(100);
    setLvl(1);
    setIsGameOver(false);
    setIsPlaying(true);
    playSynthSound("powerup");
  };

  return (
    <div className="w-full bg-cyber-card rounded-2xl border border-cyber-border overflow-hidden flex flex-col p-4 relative group">
      {/* Top dashboard status */}
      <div className="flex items-center justify-between border-b border-cyber-border/85 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyber-blue animate-pulse" />
          <span className="font-mono text-xs opacity-80 tracking-widest text-[#00f0ff]">SYS.RETRO_ENG.M-010</span>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <button
            onClick={() => setSoundEnabled(prev => !prev)}
            className={`cursor-pointer px-2 py-1 rounded border text-[10px] flex items-center gap-1.5 transition ${
              soundEnabled 
                ? "border-cyber-blue bg-cyber-blue/15 text-cyber-blue" 
                : "border-slate-700 bg-slate-900/60 text-slate-400"
            }`}
          >
            {soundEnabled ? (
              <>
                <Zap className="w-3 h-3 text-cyber-blue" />
                AUDIO ACTIVE
              </>
            ) : (
              <>
                <ZapOff className="w-3 h-3 text-slate-500" />
                AUDIO MUTED
              </>
            )}
          </button>
          <div className="flex items-center gap-1.5 text-slate-300">
            <Trophy className="w-3.5 h-3.5 text-amber-500" />
            <span>BEST: <b className="text-amber-400">{highScore}</b></span>
          </div>
        </div>
      </div>

      <div className="relative w-full aspect-[16/10] sm:aspect-video md:aspect-[16/9.5] bg-[#070b13] rounded-xl overflow-hidden border border-slate-900 flex items-center justify-center">
        {!isPlaying ? (
          <div className="absolute inset-0 bg-cyber-bg/95 flex flex-col items-center justify-center z-10 p-6 text-center">
            {isGameOver ? (
              <div className="animate-fade-in flex flex-col items-center">
                <div className="p-3 bg-cyber-pink/20 rounded-full border border-cyber-pink/40 text-cyber-pink mb-4">
                  <Award className="w-10 h-10 animate-bounce" />
                </div>
                <h4 className="font-display text-2xl font-bold bg-gradient-to-r from-red-500 via-[#ff007f] to-purple-600 bg-clip-text text-transparent mb-1">
                  TACTICAL SHIP DESTROYED
                </h4>
                <p className="font-mono text-xs text-slate-400 mb-6">
                  Severe containment failure. Score acquired: <b className="text-cyber-pink">{score}</b>
                </p>
                <button
                  id="restart-arcade-jet"
                  onClick={handleStartGame}
                  className="cursor-pointer font-mono font-bold text-xs bg-gradient-to-r from-cyber-pink to-cyber-purple hover:opacity-90 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition tracking-wider box-glow-pink"
                >
                  <RotateCcw className="w-4 h-4" />
                  INITIATE REBOOT
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center max-w-sm">
                <div className="p-3 bg-cyber-blue/15 rounded-full border border-cyber-blue/35 text-cyber-blue mb-4">
                  <Play className="w-10 h-10" />
                </div>
                <h4 className="font-display text-xl font-bold text-white mb-2 tracking-wide">
                  M-010 Hyper Flight Simulator
                </h4>
                <p className="text-xs text-slate-400 mb-6 font-sans">
                  Steer using your cursor / Touch coordinates on the canvas. Evade neon alien vector structures and capture tech-upgrades!
                </p>
                <button
                  id="start-arcade-jet"
                  onClick={handleStartGame}
                  className="cursor-pointer font-mono font-bold text-xs bg-gradient-to-r from-cyber-blue to-[#0010ff] hover:opacity-90 text-slate-950 px-6 py-3 rounded-lg flex items-center gap-2 transition tracking-wide hover:scale-105"
                >
                  <Play className="w-4 h-4 fill-slate-950" />
                  ENGAGE SIMULATION
                </button>
              </div>
            )}
          </div>
        ) : null}

        <canvas
          id="retro-flight-game"
          ref={canvasRef}
          className="w-full h-full cursor-none block bg-[#03060c]"
        />

        {/* Real-time Game Overlays */}
        {isPlaying && (
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none font-mono">
            {/* Score & Lvl */}
            <div className="flex flex-col gap-1">
              <div className="text-slate-400 text-[10px]">CURRENT METRICS</div>
              <div className="text-sm font-bold text-[#e2e8f0]">
                SCORE: <span className="text-cyber-blue">{score}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Level indicator */}
              <div className="bg-slate-950/80 border border-cyber-blue/20 rounded px-2' py-0.5 text-xs text-cyber-blue flex items-center gap-1">
                <Zap className="w-3 h-3 text-cyber-blue" />
                <span>LVL {lvl}</span>
              </div>
              {/* HP Core Bar */}
              <div className="bg-slate-950/80 border border-cyber-border rounded px-2.5 py-1 text-xs text-slate-300 flex items-center gap-2 min-w-[120px]">
                <Shield className="w-3.5 h-3.5 text-cyber-pink" />
                <div className="flex-1 bg-slate-800 h-2 rounded overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-cyber-pink to-purple-600 h-full transition-all duration-100"
                    style={{ width: `${hp}%` }}
                  />
                </div>
                <span className="text-[10px] text-[#ff007f] font-bold">{hp}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer controls layout */}
      <div className="mt-3 flex items-center justify-between">
        <span className="text-slate-500 font-mono text-[10px]">
          [ INTERACTIVE WORKFLOW GENERATION ]
        </span>
        <span className="text-slate-400 font-sans text-[11px] flex items-center gap-1">
          Developed natively via <b className="text-cyber-blue">HTML5 high-speed Canvas</b>
        </span>
      </div>
    </div>
  );
}
