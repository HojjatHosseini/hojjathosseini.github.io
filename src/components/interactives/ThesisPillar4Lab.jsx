import React, { useState, useRef } from 'react';
import { ShieldCheck, Lock, Unlock, Activity, AlertCircle } from 'lucide-react';

export default function ThesisPillar4Lab() {
  const [elbowAngle, setElbowAngle] = useState(90);
  const [muscleState, setMuscleState] = useState('relaxed'); // 'relaxed' | 'isometric_fist' | 'hand_open'
  const [isMoving, setIsMoving] = useState(false);
  const [baselineAngle, setBaselineAngle] = useState(90);
  const [latchedHand, setLatchedHand] = useState('Fist (Holding Cup)');
  const [statusLog, setStatusLog] = useState('System initialized at 90° baseline. Move elbow or toggle muscle state to test Dual-Gate safety.');
  const moveTimerRef = useRef(null);

  const handleElbowChange = (newAngle) => {
    setElbowAngle(newAngle);
    setIsMoving(true);
    setStatusLog(`Arm moving (${newAngle}°): IMU velocity ||w|| >= threshold -> SAFETY LATCH engaged! Prosthetic holds "${latchedHand}" and ignores geomagnetic drift.`);
    if (moveTimerRef.current) clearTimeout(moveTimerRef.current);
    moveTimerRef.current = setTimeout(() => {
      setIsMoving(false);
    }, 650);
  };

  const gateKin = !isMoving;
  const gateEmg = muscleState === 'relaxed';
  const gateCapture = gateKin && gateEmg;
  const driftMicroTesla = Math.round(Math.abs(elbowAngle - baselineAngle) * 0.55); // 0 to ~50 uT realistic scale
  const needsRebase = Math.abs(elbowAngle - baselineAngle) >= 8;

  const triggerRebase = () => {
    if (!gateCapture) {
      setStatusLog(
        !gateKin
          ? 'BLOCKED: Cannot capture baseline while forearm is moving (IMU Gate = 0).'
          : 'BLOCKED by sEMG Gate! Muscle is in active contraction — rebasing now would corrupt baseline and cause phantom errors on release.'
      );
      return;
    }
    setBaselineAngle(elbowAngle);
    setStatusLog(`REBASED at ${elbowAngle}° after 250 ms Dual-Gate hold (IMU stillness AND sEMG rest). Geomagnetic cross-term offset zeroed!`);
  };

  const applyMuscle = (st) => {
    setMuscleState(st);
    if (isMoving) {
      setStatusLog('Arm moving: Safety Latch blocks new gesture commands until stationary.');
      return;
    }
    if (st === 'isometric_fist') {
      setLatchedHand('Fist (Holding Cup)');
      setStatusLog('Active Fist confirmed (10x 50 ms debounce). Hand LATCHED. Note: Gate 2 (sEMG) is RED so stationary isometric hold will NOT trigger false rebasing!');
    } else if (st === 'hand_open') {
      setLatchedHand('Hand Open (Released)');
      setStatusLog('Explicit Hand Open (HO) detected: grip safely released! Notice Rest never opens the hand.');
    } else {
      setStatusLog(`Muscle relaxed (Rest). Grip stays safely latched as "${latchedHand}" (Rest-Decoupling safety rule). Dual-Gate ready for rebasing.`);
    }
  };

  // Arm SVG kinematics
  const shoulderX = 85;
  const shoulderY = 55;
  const elbowX = 85;
  const elbowY = 148;
  const rad = ((180 - elbowAngle) * Math.PI) / 180;
  const handX = elbowX + Math.sin(rad) * 105;
  const handY = elbowY - Math.cos(rad) * 105;

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-12 gap-5">
        {/* Interactive Kinematics Rig */}
        <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-5 text-slate-100 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-rose-400 font-bold">Move -&gt; Rest -&gt; Rebase Sandbox</span>
            <span
              className={`px-2 py-0.5 rounded font-semibold flex items-center gap-1 ${
                isMoving || (needsRebase && !gateCapture)
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              }`}
            >
              {isMoving ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
              {isMoving ? 'SAFETY LATCH' : 'ACTIVE FSM'}
            </span>
          </div>

          <svg viewBox="0 0 280 220" className="w-full h-52 bg-slate-900/70 rounded-xl border border-slate-800">
            {/* Geomagnetic earth field lines */}
            {[30, 75, 120, 165, 210, 255].map((x) => (
              <line key={x} x1={x} y1="8" x2={x - 16} y2="212" stroke="rgba(56,189,248,0.12)" strokeDasharray="4,4" />
            ))}
            <text x="180" y="22" fill="#38bdf8" fontSize="9" fontFamily="monospace" opacity="0.7">
              B_earth (30–60 uT)
            </text>

            {/* Upper Arm */}
            <line x1={shoulderX} y1={shoulderY} x2={elbowX} y2={elbowY} stroke="#64748b" strokeWidth="18" strokeLinecap="round" />
            {/* IMU3 badge */}
            <rect x="65" y="88" width="40" height="16" rx="4" fill="#38bdf8" opacity="0.85" />
            <text x="85" y="99" textAnchor="middle" fill="#0f172a" fontSize="8" fontFamily="monospace" fontWeight="bold">IMU3</text>

            {/* Forearm + EMK Socket */}
            <line x1={elbowX} y1={elbowY} x2={handX} y2={handY} stroke={isMoving ? '#f43f5e' : '#38bdf8'} strokeWidth="16" strokeLinecap="round" />
            <circle cx={elbowX} cy={elbowY} r="9" fill="#1e293b" stroke="#e2e8f0" strokeWidth="2" />

            {/* Prosthetic Hand Indicator */}
            <circle
              cx={handX}
              cy={handY}
              r={latchedHand.includes('Fist') ? 13 : 17}
              fill={latchedHand.includes('Fist') ? '#f59e0b' : '#10b981'}
              fillOpacity="0.3"
              stroke={latchedHand.includes('Fist') ? '#f59e0b' : '#10b981'}
              strokeWidth="2.5"
            />
            <text x={handX} y={handY + 3} textAnchor="middle" fill="#fff" fontSize="8" fontFamily="monospace" fontWeight="bold">
              {latchedHand.includes('Fist') ? 'GRIP' : 'OPEN'}
            </text>

            <text x="16" y="205" fill="#94a3b8" fontSize="10" fontFamily="monospace">
              Elbow: {elbowAngle}° | Baseline: {baselineAngle}° | Drift: ~{driftMicroTesla} uT
            </text>
          </svg>

          {/* Controls */}
          <div className="space-y-3">
            <div>
              <div className="flex justify-between font-mono text-xs mb-1">
                <span>Drag Elbow Angle (45° Flexion &lt;-&gt; 135° Extension)</span>
                <span className="text-sky-400 font-bold">{elbowAngle}°</span>
              </div>
              <input
                type="range"
                min={45}
                max={135}
                value={elbowAngle}
                onChange={(e) => handleElbowChange(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'relaxed', label: 'Muscle Rest' },
                { id: 'isometric_fist', label: 'Isometric Fist' },
                { id: 'hand_open', label: 'Hand Open (HO)' },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => applyMuscle(btn.id)}
                  className={`py-2 px-2 rounded-lg text-[11px] font-mono border transition ${
                    muscleState === btn.id
                      ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold'
                      : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-amber-500/60'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dual-Gate LED Panel & D4 Causal Replay */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-5 space-y-3">
            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              Dual-Gate Trigger Logic (G_capture = G_kin AND G_emg)
            </h4>

            <div className="grid grid-cols-3 gap-2.5 font-mono text-center">
              <div className={`rounded-xl p-3 border ${gateKin ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-600 dark:text-emerald-300' : 'bg-rose-500/15 border-rose-500/40 text-rose-600 dark:text-rose-300'}`}>
                <div className="text-[10px]">Gate 1: IMU</div>
                <div className="text-sm font-bold mt-0.5">{gateKin ? 'STILL (1)' : 'MOVING (0)'}</div>
              </div>
              <div className={`rounded-xl p-3 border ${gateEmg ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-600 dark:text-emerald-300' : 'bg-rose-500/15 border-rose-500/40 text-rose-600 dark:text-rose-300'}`}>
                <div className="text-[10px]">Gate 2: sEMG</div>
                <div className="text-sm font-bold mt-0.5">{gateEmg ? 'REST (1)' : 'ACTIVE (0)'}</div>
              </div>
              <div className={`rounded-xl p-3 border ${gateCapture ? 'bg-sky-500/15 border-sky-500/40 text-sky-600 dark:text-sky-300' : 'bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-500'}`}>
                <div className="text-[10px]">AND Trigger</div>
                <div className="text-sm font-bold mt-0.5">{gateCapture ? 'READY' : 'BLOCKED'}</div>
              </div>
            </div>

            <button
              onClick={triggerRebase}
              className={`w-full py-2.5 rounded-xl font-mono text-xs font-bold transition ${
                gateCapture
                  ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-500 hover:bg-rose-500/20 hover:text-rose-400'
              }`}
            >
              Capture New Magnetic Baseline B_ST (250 ms Guard)
            </button>

            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
              <span>{statusLog}</span>
            </div>
          </div>

          {/* Real Metrics from Thesis Ch 6.6 & 6.10 */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-5 space-y-3">
            <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-sky-500" />
              Day-4 Causal Streaming Replay (49 Trials · 20 Hz / 50 ms Step)
            </h4>
            <div className="space-y-2.5 font-mono text-xs">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sky-600 dark:text-sky-400 font-semibold">KMG Only (T3) — 34 / 49 Completed</span>
                  <span className="font-bold">69.4% · 3.50 s median</span>
                </div>
                <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-sky-500" style={{ width: '69.4%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Fusion (T3) — 31 / 49 Completed</span>
                  <span className="font-bold">63.3% · 4.70 s median</span>
                </div>
                <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: '63.3%' }} />
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-amber-600 dark:text-amber-400 font-semibold">sEMG Only (T3) — 23 / 49 Completed</span>
                  <span className="font-bold">46.9% · 3.80 s median</span>
                </div>
                <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-amber-500" style={{ width: '46.9%' }} />
                </div>
              </div>
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 pt-1">
              IMU Motion Detector: <strong>93.23% Macro-F1</strong> (94.64% sensitivity, 2.46% FPR). Dev Multi-Posture T2: <strong>95.80%</strong>. Note: Causal offline replay—not closed-loop live motor grasping.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
