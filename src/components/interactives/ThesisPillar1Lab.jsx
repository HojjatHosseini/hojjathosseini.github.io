import React, { useState, useMemo } from 'react';
import { Activity, Cpu, Layers, Sliders } from 'lucide-react';
import { assetUrl } from '../../utils/asset';

const GESTURES = [
  { id: 'FI', label: 'Fist (FI)', kmgShift: [0.85, 0.45, 0.72], freqPeak: 6, emgGain: 1.0 },
  { id: 'PI', label: 'Pinch (PI)', kmgShift: [0.35, 0.25, 0.92], freqPeak: 5, emgGain: 0.72 },
  { id: 'TR', label: 'Tripod (TR)', kmgShift: [0.42, 0.30, 0.88], freqPeak: 7, emgGain: 0.82 },
  { id: 'HO', label: 'Hand Open (HO)', kmgShift: [-0.65, -0.30, -0.55], freqPeak: 4, emgGain: 0.65 },
  { id: 'RE', label: 'Rest (RE)', kmgShift: [0.02, 0.01, 0.02], freqPeak: 1, emgGain: 0.08 },
];

const EFFORTS = [
  { id: 'L', label: 'Low (L)', emgScale: 0.38, kmgSat: 0.78 },
  { id: 'M', label: 'Medium (M)', emgScale: 0.70, kmgSat: 0.94 },
  { id: 'H', label: 'High (H)', emgScale: 1.0, kmgSat: 1.0 },
];

const STRATEGIES = [
  { id: 'emg', name: 'sEMG Only', input: '40 TD5 (8 ch)', gesture: 80.01, effort: 59.53, note: 'Strong effort sensitivity (+13.61% over KMG), weaker dynamic posture gesture stability.' },
  { id: 'kmg', name: 'KMG Only', input: '400 TD5 (80 mag)', gesture: 84.28, effort: 45.92, note: '+4.27% over sEMG for T3 gestures; saturates mechanically at high contraction effort.' },
  { id: 'fusion', name: 'Multimodal Fusion', input: 'Raw 88 ch', gesture: 84.33, effort: 50.17, note: 'Only +0.05% gesture gain over KMG alone while degrading conditional effort (-9.36% vs sEMG).' },
  { id: 'spec', name: 'Specialized (Proposed)', input: 'KMG->Gesture · sEMG->Effort', gesture: 84.28, effort: 59.53, note: 'Decouples gesture geometry (KMG) from motor-unit recruitment amplitude (sEMG) with zero trade-off.' },
];

const RATES = [
  { hz: 300, t1: 94.05, t3: 79.80, fusion: 82.98, bwReduction: 0 },
  { hz: 155, t1: 95.36, t3: 79.93, fusion: 82.77, bwReduction: 48.3 },
  { hz: 80, t1: 95.23, t3: 79.72, fusion: 82.52, bwReduction: 73.3 },
  { hz: 40, t1: 94.21, t3: 78.59, fusion: 83.15, bwReduction: 86.7 },
  { hz: 20, t1: 94.03, t3: 77.95, fusion: 84.08, bwReduction: 93.3 },
  { hz: 10, t1: 80.94, t3: 72.45, fusion: 84.22, bwReduction: 96.7 },
];

export default function ThesisPillar1Lab() {
  const [tab, setTab] = useState('signals');
  const [gestureId, setGestureId] = useState('FI');
  const [effortId, setEffortId] = useState('M');
  const [strategyId, setStrategyId] = useState('spec');
  const [rateIdx, setRateIdx] = useState(2); // 80 Hz default highlight

  const gesture = GESTURES.find((g) => g.id === gestureId);
  const effort = EFFORTS.find((e) => e.id === effortId);
  const strategy = STRATEGIES.find((s) => s.id === strategyId);
  const rate = RATES[rateIdx];

  // Generate deterministic synthetic KMG & sEMG waveforms matching Thesis Fig 4-2 physics
  const { kmgPoints, emgPoints, kmgSpec, emgSpec } = useMemo(() => {
    const N = 80;
    const kPts = [];
    const ePts = [];
    const isRest = gesture.id === 'RE';
    const kAmp = isRest ? 0.03 : gesture.kmgShift[0] * effort.kmgSat;
    const eAmp = isRest ? 0.05 : gesture.emgGain * effort.emgScale;

    for (let i = 0; i < N; i++) {
      const t = i / (N - 1);
      // Contraction pulse between t=0.22 and t=0.78
      const env =
        1 / (1 + Math.exp(-(t - 0.24) * 32)) - 1 / (1 + Math.exp(-(t - 0.76) * 32));
      const kVal = 0.5 - kAmp * 0.34 * env + Math.sin(i * 0.45) * 0.012;
      const pseudoNoise =
        Math.sin(i * 17.3) * 0.55 + Math.cos(i * 29.1) * 0.32 + Math.sin(i * 43.7) * 0.13;
      const eVal = 0.5 + pseudoNoise * (0.04 + eAmp * 0.42 * env);
      kPts.push(`${(t * 320).toFixed(1)},${(kVal * 90).toFixed(1)}`);
      ePts.push(`${(t * 320).toFixed(1)},${(eVal * 90).toFixed(1)}`);
    }

    // 16 time cols x 8 log-freq rows scalogram cells
    const kGrid = [];
    const eGrid = [];
    for (let row = 0; row < 8; row++) {
      // row 0 = high freq, row 7 = low freq
      for (let col = 0; col < 16; col++) {
        const tc = col / 15;
        const env = tc > 0.2 && tc < 0.8 ? 1 : 0.12;
        const edge = Math.abs(tc - 0.22) < 0.09 || Math.abs(tc - 0.78) < 0.09 ? 1 : 0.45;
        // KMG energy concentrated <20 Hz (bottom 3 rows: row 5,6,7)
        const kBand = row >= 5 ? 0.85 : row >= 3 ? 0.28 : 0.08;
        const kInt = isRest
          ? 0.08 + (row >= 6 ? 0.12 : 0)
          : Math.min(1, kBand * (0.35 + 0.65 * edge) * Math.abs(kAmp) + 0.08);
        // sEMG energy concentrated 60-200 Hz (middle rows: row 1..5), scales cleanly with effort
        const eBand = row >= 1 && row <= 4 ? 0.95 : row === 5 ? 0.55 : 0.18;
        const eInt = isRest ? 0.05 : Math.min(1, eBand * env * eAmp + 0.04);
        kGrid.push({ row, col, val: kInt });
        eGrid.push({ row, col, val: eInt });
      }
    }
    return { kmgPoints: kPts.join(' '), emgPoints: ePts.join(' '), kmgSpec: kGrid, emgSpec: eGrid };
  }, [gesture, effort]);

  const infernoColor = (v) => {
    const c = Math.max(0, Math.min(1, v));
    if (c < 0.25) return `rgb(${Math.round(15 + c * 160)}, ${Math.round(12 + c * 40)}, ${Math.round(45 + c * 220)})`;
    if (c < 0.6) return `rgb(${Math.round(90 + (c - 0.25) * 420)}, ${Math.round(25 + (c - 0.25) * 150)}, ${Math.round(110 - (c - 0.25) * 140)})`;
    return `rgb(${Math.round(235 + (c - 0.6) * 50)}, ${Math.round(115 + (c - 0.6) * 320)}, ${Math.round(30 + (c - 0.6) * 260)})`;
  };

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'signals', label: 'Gesture x Effort & fCWT Physics', icon: Activity },
          { id: 'strategies', label: '4-Strategy Decoupling & Sample Rate', icon: Sliders },
          { id: 'hardware', label: 'EMK Socket CAD & Bus Architecture', icon: Cpu },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                tab === t.id
                  ? 'bg-sky-500 text-slate-950 border-sky-500'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-500/50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {tab === 'signals' && (
        <div className="grid lg:grid-cols-12 gap-5">
          {/* Controls */}
          <div className="lg:col-span-4 space-y-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-4">
            <div>
              <div className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400 mb-2">
                1. Select Hand Gesture
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {GESTURES.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setGestureId(g.id)}
                    className={`px-2.5 py-2 rounded-lg text-xs font-mono border text-left transition ${
                      gestureId === g.id
                        ? 'bg-sky-500 text-slate-950 border-sky-500 font-bold'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-sky-500/50'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400 mb-2">
                2. Target Perceived Effort (L / M / H)
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {EFFORTS.map((e) => (
                  <button
                    key={e.id}
                    onClick={() => setEffortId(e.id)}
                    className={`px-2.5 py-2 rounded-lg text-xs font-mono border transition ${
                      effortId === e.id
                        ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500/50'
                    }`}
                  >
                    {e.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 p-3.5 text-xs space-y-2">
              <div className="font-semibold text-slate-900 dark:text-white">Why Specialized Decoupling Works</div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                Toggle <strong className="text-amber-500">Low -&gt; High effort</strong> during <strong>Fist</strong>: notice how the <strong className="text-sky-400">KMG</strong> magnetic shift changes sharply across gestures (&lt;20 Hz mechanical motion) but <em>saturates</em> between Medium and High effort. Meanwhile, <strong className="text-amber-400">sEMG</strong> spectral energy (60–200 Hz MUAP bursts) scales cleanly with effort.
              </p>
            </div>
          </div>

          {/* Dual Signal & fCWT Plots */}
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
            {/* KMG Panel */}
            <div className="rounded-2xl border border-sky-500/30 bg-slate-950 p-4 text-slate-100 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-sky-400 font-semibold">KMG Magnetometer (300 Hz)</span>
                <span className="text-slate-400">Band: &lt;20 Hz</span>
              </div>
              <svg viewBox="0 0 320 92" className="w-full h-24 bg-slate-900/80 rounded-lg border border-slate-800">
                <rect x="70" y="0" width="180" height="92" fill="rgba(56,189,248,0.08)" />
                <polyline fill="none" stroke="#38bdf8" strokeWidth="2.2" points={kmgPoints} />
              </svg>
              <div className="text-[10px] font-mono text-slate-400 flex justify-between">
                <span>fCWT Scalogram (1–145 Hz log)</span>
                <span className="text-sky-400">Mechanical Deformation</span>
              </div>
              <svg viewBox="0 0 320 112" className="w-full h-28 rounded-lg border border-slate-800">
                {kmgSpec.map((cell, idx) => (
                  <rect
                    key={idx}
                    x={cell.col * 20}
                    y={cell.row * 14}
                    width="20.5"
                    height="14.5"
                    fill={infernoColor(cell.val)}
                  />
                ))}
                <text x="6" y="14" fill="#e2e8f0" fontSize="9" fontFamily="monospace">145 Hz</text>
                <text x="6" y="106" fill="#e2e8f0" fontSize="9" fontFamily="monospace">1 Hz (Peak)</text>
              </svg>
            </div>

            {/* sEMG Panel */}
            <div className="rounded-2xl border border-amber-500/30 bg-slate-950 p-4 text-slate-100 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-amber-400 font-semibold">sEMG Differential (1000 Hz)</span>
                <span className="text-slate-400">Band: 60–200 Hz</span>
              </div>
              <svg viewBox="0 0 320 92" className="w-full h-24 bg-slate-900/80 rounded-lg border border-slate-800">
                <rect x="70" y="0" width="180" height="92" fill="rgba(245,158,11,0.08)" />
                <polyline fill="none" stroke="#f59e0b" strokeWidth="1.6" points={emgPoints} />
              </svg>
              <div className="text-[10px] font-mono text-slate-400 flex justify-between">
                <span>fCWT Scalogram (20–450 Hz log)</span>
                <span className="text-amber-400">MUAP Effort Scaling</span>
              </div>
              <svg viewBox="0 0 320 112" className="w-full h-28 rounded-lg border border-slate-800">
                {emgSpec.map((cell, idx) => (
                  <rect
                    key={idx}
                    x={cell.col * 20}
                    y={cell.row * 14}
                    width="20.5"
                    height="14.5"
                    fill={infernoColor(cell.val)}
                  />
                ))}
                <text x="6" y="14" fill="#e2e8f0" fontSize="9" fontFamily="monospace">450 Hz</text>
                <text x="6" y="64" fill="#fef3c7" fontSize="9" fontFamily="monospace">~150 Hz</text>
                <text x="6" y="106" fill="#e2e8f0" fontSize="9" fontFamily="monospace">20 Hz</text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {tab === 'strategies' && (
        <div className="grid lg:grid-cols-12 gap-5">
          {/* 4-Strategy Comparison */}
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                Thesis Table 6-1 · T3 Dynamic Benchmark (483 Repetitions)
              </h4>
              <span className="font-mono text-[11px] text-sky-500">Macro-F1 (%)</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {STRATEGIES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setStrategyId(s.id)}
                  className={`p-3 rounded-xl border text-left transition ${
                    strategyId === s.id
                      ? 'bg-sky-500/15 border-sky-500 text-slate-900 dark:text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <div className="font-semibold text-xs">{s.name}</div>
                  <div className="font-mono text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{s.input}</div>
                </button>
              ))}
            </div>

            <div className="space-y-3 pt-1">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-sky-600 dark:text-sky-400">9-Class Dynamic Gesture (T3)</span>
                  <span className="font-bold text-slate-900 dark:text-white">{strategy.gesture.toFixed(2)}%</span>
                </div>
                <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-sky-500 to-cyan-400 transition-all duration-300"
                    style={{ width: `${strategy.gesture}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1">
                  <span className="text-amber-600 dark:text-amber-400">Conditional Effort (L/M/H)</span>
                  <span className="font-bold text-slate-900 dark:text-white">{strategy.effort.toFixed(2)}%</span>
                </div>
                <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-orange-400 transition-all duration-300"
                    style={{ width: `${strategy.effort}%` }}
                  />
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200 dark:border-slate-700">
              {strategy.note}
            </p>
          </div>

          {/* KMG Causal Downsampling Explorer */}
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">
                Causal Kaiser Downsampling Trade-Off (Fig. 6-3)
              </h4>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold">
                {rate.hz} Hz
              </span>
            </div>

            <div className="space-y-2">
              <input
                type="range"
                min={0}
                max={RATES.length - 1}
                step={1}
                value={rateIdx}
                onChange={(e) => setRateIdx(Number(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between font-mono text-[10px] text-slate-500 dark:text-slate-400">
                {RATES.map((r, i) => (
                  <button
                    key={r.hz}
                    onClick={() => setRateIdx(i)}
                    className={i === rateIdx ? 'text-sky-500 font-bold' : ''}
                  >
                    {r.hz}Hz
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center font-mono">
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] text-slate-500">T1 Static KMG</div>
                <div className="text-lg font-bold text-sky-500">{rate.t1.toFixed(2)}%</div>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] text-slate-500">T3 Dynamic KMG</div>
                <div className="text-lg font-bold text-emerald-500">{rate.t3.toFixed(2)}%</div>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] text-slate-500">Data Saved</div>
                <div className="text-lg font-bold text-amber-500">{rate.bwReduction.toFixed(1)}%</div>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              (Thesis Table B-6): Because muscle-tendon mechanics live below 20 Hz, reducing KMG sampling from <strong>300 Hz to 80 Hz</strong> cuts raw sample volume by <strong>73.3%</strong> while changing T3 Macro-F1 by only <strong>0.08 pp</strong> (79.80% -&gt; 79.72%; T1 reaches 95.23%). Dropping below 20 Hz approaches the Nyquist edge of rapid gesture transients.
            </p>
          </div>
        </div>
      )}

      {tab === 'hardware' && (
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-4 space-y-2.5">
            <div className="font-mono text-xs text-sky-500 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>Exploded 3D CAD · EMK Socket (Thesis Fig. 3-4)</span>
            </div>
            <img src={assetUrl('images/emk-socket-cad.jpg')} alt="EMK Socket CAD" className="w-full h-56 object-contain bg-white rounded-xl p-2" />
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Custom 3D-scanned ergonomic outer chassis and BIOMEC spring-loaded dry sEMG enclosures designed in SolidWorks to integrate 8 pre-existing lab magnetometer strips (80x LIS3MDL), Main Board + IMU500, EMG-BUS, IMU1025, and dual Li-Po + BMS bays.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-4 space-y-2.5">
            <div className="font-mono text-xs text-emerald-500 flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              <span>CAN-FD & Wi-Fi Telemetry Bus (Thesis Fig. 3-1)</span>
            </div>
            <img src={assetUrl('images/hardware-arch.jpg')} alt="Hardware Architecture" className="w-full h-56 object-contain bg-white rounded-xl p-2" />
            <p className="text-xs text-slate-600 dark:text-slate-300">
              8 KMG strips and EMG-BUS converge onto the lab Main Board via 1 Mbps CAN-FD, while upper-arm IMU3 streams over Wi-Fi UDP into our custom multi-threaded Python DAQ suite with SHA-256 raw integrity archival.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
