import React, { useState } from 'react';
import { Play, RotateCcw, AlertTriangle, CheckCircle2, Cable } from 'lucide-react';

// Exact Staircase Taguchi selections from Thesis Ch. 5.10 (Fig 5-3)
const SELECTED_BY_STRIP = {
  1: [2, 4, 6, 8],
  4: [31, 32, 35, 38],
  7: [61, 62, 65, 66, 68, 69, 70],
  8: [71, 75, 76, 80],
};
const NEGATIVE_NOISE = {
  1: [5, 7, 9, 10],
  4: [34, 37],
  7: [63, 64, 67],
  8: [72, 74, 78],
};

const STAGES = [
  {
    id: 0,
    title: 'Initial Dense Array (80 Sensors / 8 Strips)',
    desc: '2^80 (~1.2e24) combinations. All 8 ribbon cables occupy the narrow socket wall, maximizing connector failure risk and cross-day overfitting.',
    activeStrips: [1, 2, 3, 4, 5, 6, 7, 8],
    prunedStrips: [],
    activeSensors: 80,
    portsCut: 0,
    d1d3: 88.43,
    d4: 39.92,
  },
  {
    id: 1,
    title: 'Stage 1: L16 Strip Screening (-50% Wiring Immediately)',
    desc: 'Strip 3 has negative delta-SNR (-0.113 dB, red) and is eliminated. Top 4 strips (S7: 35.97%, S8: 33.74%, S1: 10.39%, S4: 3.83%) capture 83.93% variance (>80% Pareto) and cut socket ports in half.',
    activeStrips: [1, 4, 7, 8],
    prunedStrips: [],
    activeSensors: 40,
    portsCut: 50,
    d1d3: 87.2,
    d4: 44.1,
  },
  {
    id: 2,
    title: 'Stage 2: Backward Pruning — Strip 4 (Extensors)',
    desc: 'Strong flexor strips (S7, S8) stay locked as a stable background baseline. L16 screens S31–S40 and retains 4 key extensor sensors (S31, S32, S35, S38).',
    activeStrips: [1, 4, 7, 8],
    prunedStrips: [4],
    activeSensors: 34,
    portsCut: 50,
    d1d3: 86.8,
    d4: 44.7,
  },
  {
    id: 3,
    title: 'Stage 3: Backward Pruning — Strip 1 (Ulnar)',
    desc: 'With S4 fixed at 4 sensors and S7+S8 locked, L16 prunes Strip 1 down to 4 sensors (S2, S4, S6, S8), removing 4 noisy channels (S5, S7, S9, S10).',
    activeStrips: [1, 4, 7, 8],
    prunedStrips: [4, 1],
    activeSensors: 28,
    portsCut: 50,
    d1d3: 86.4,
    d4: 45.3,
  },
  {
    id: 4,
    title: 'Stage 4: Backward Pruning — Strip 7 (Superficial Flexors)',
    desc: 'Backbone finger-flexor strip retains 7 positive-SNR sensors (S61, S62, S65, S66, S68, S69, S70) while removing S63, S64, S67.',
    activeStrips: [1, 4, 7, 8],
    prunedStrips: [4, 1, 7],
    activeSensors: 25,
    portsCut: 50,
    d1d3: 86.1,
    d4: 45.8,
  },
  {
    id: 5,
    title: 'Stage 5: Final Pruning — Strip 8 (19 Sensors on 4 Strips)',
    desc: 'Selects S71, S75, S76, S80 and rejects marginal sensor S73. Achieves 85.74% (ResNet) / 86.08% (XGBoost) on D1–D3 and 46.22% on frozen Day 4 (+6.30% over full 80-sensor array!).',
    activeStrips: [1, 4, 7, 8],
    prunedStrips: [4, 1, 7, 8],
    activeSensors: 19,
    portsCut: 50,
    d1d3: 85.74,
    d4: 46.22,
  },
];

const BENCHMARK_METHODS = [
  { id: 'taguchi19', name: 'Staircase Taguchi (Proposed)', sensors: 19, strips: 4, cut: 50.0, devResNet: 85.74, d4ResNet: 46.22, time: '96 sec', stripsUsed: [1, 4, 7, 8] },
  { id: 'shap19', name: 'SHAP Attribution', sensors: 19, strips: 7, cut: 12.5, devResNet: 82.86, d4ResNet: 47.91, time: 'Med', stripsUsed: [1, 2, 4, 5, 6, 7, 8] },
  { id: 'ga19', name: 'Genetic Algorithm (GA)', sensors: 19, strips: 8, cut: 0.0, devResNet: 85.31, d4ResNet: 45.60, time: 'High', stripsUsed: [1, 2, 3, 4, 5, 6, 7, 8] },
  { id: 'mrmr19', name: 'mRMR Mutual Info', sensors: 19, strips: 7, cut: 12.5, devResNet: 85.04, d4ResNet: 39.97, time: 'Fast', stripsUsed: [1, 2, 4, 5, 6, 7, 8] },
  { id: 'sbs14', name: 'Sequential Backward (SBS)', sensors: 14, strips: 8, cut: 0.0, devResNet: 85.07, d4ResNet: 43.49, time: '>11 hrs', stripsUsed: [1, 2, 3, 4, 5, 6, 7, 8] },
  { id: 'ladder20', name: 'Manual 2-Strip Ladder', sensors: 20, strips: 2, cut: 75.0, devResNet: 83.37, d4ResNet: 36.06, time: 'Manual', stripsUsed: [7, 8] },
  { id: 'full80', name: 'Full 80-Sensor Array', sensors: 80, strips: 8, cut: 0.0, devResNet: 88.43, d4ResNet: 39.92, time: 'Baseline', stripsUsed: [1, 2, 3, 4, 5, 6, 7, 8] },
];

const STRIP_ANATOMY = {
  1: 'Ulnar (10.4% var)',
  2: 'Dorsal-Ulnar',
  3: 'Noisy (-0.113 dB)',
  4: 'Extensors (3.8% var)',
  5: 'Dorsal-Radial',
  6: 'Lateral',
  7: 'Sup. Flexors (36.0%)',
  8: 'Deep Flexors (33.7%)',
};

export default function ThesisPillar2Lab() {
  const [stageIdx, setStageIdx] = useState(5);
  const [includeS73, setIncludeS73] = useState(false);
  const [compareMethod, setCompareMethod] = useState('taguchi19');

  const stage = STAGES[stageIdx];
  const comp = BENCHMARK_METHODS.find((m) => m.id === compareMethod);

  const getSensorState = (strip, localIdx) => {
    const sensorId = (strip - 1) * 10 + localIdx + 1;

    if (compareMethod !== 'taguchi19') {
      if (!comp.stripsUsed.includes(strip)) return 'off';
      if (compareMethod === 'full80' || compareMethod === 'ladder20') return 'selected';
      // Illustrative scattered sensor distribution for GA/SBS/mRMR/SHAP
      const pick = (sensorId * 7 + strip * 3) % 10 < (comp.sensors > 15 ? 3 : 2);
      return pick ? 'scattered' : 'strip-occupied';
    }

    if (stageIdx === 0) return 'baseline';
    if (strip === 3) return 'noise';
    if (!stage.activeStrips.includes(strip)) return 'off';
    if (!stage.prunedStrips.includes(strip)) return 'locked';

    if (sensorId === 73 && includeS73) return 'trap';
    if (SELECTED_BY_STRIP[strip]?.includes(sensorId)) return 'selected';
    if (NEGATIVE_NOISE[strip]?.includes(sensorId)) return 'noise';
    return 'pruned';
  };

  const d4ScoreDisplay =
    compareMethod === 'taguchi19' && stageIdx === 5
      ? includeS73
        ? 35.69 // -10.53% drop discovered in Thesis Ch. 5.10.1
        : 46.22
      : compareMethod === 'taguchi19'
      ? stage.d4
      : comp.d4ResNet;

  return (
    <div className="space-y-6">
      {/* Top Controls */}
      <div className="grid lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase text-emerald-600 dark:text-emerald-400 font-bold">
              5-Stage Staircase Taguchi Stepper
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  setCompareMethod('taguchi19');
                  setStageIdx((s) => (s + 1) % STAGES.length);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition"
              >
                <Play className="w-3 h-3" /> Next Stage
              </button>
              <button
                onClick={() => {
                  setCompareMethod('taguchi19');
                  setStageIdx(0);
                  setIncludeS73(false);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-6 gap-1.5">
            {STAGES.map((st) => (
              <button
                key={st.id}
                onClick={() => {
                  setCompareMethod('taguchi19');
                  setStageIdx(st.id);
                }}
                className={`py-1.5 rounded-lg font-mono text-xs border transition ${
                  compareMethod === 'taguchi19' && stageIdx === st.id
                    ? 'bg-emerald-500 text-slate-950 border-emerald-500 font-bold'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {st.id === 0 ? 'Init' : `S${st.id}`}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3">
            <div className="font-semibold text-xs sm:text-sm text-slate-900 dark:text-white">
              {compareMethod === 'taguchi19' ? stage.title : `${comp.name} (${comp.sensors} sensors across ${comp.strips} strips)`}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
              {compareMethod === 'taguchi19'
                ? stage.desc
                : `Requires routing ${comp.strips} physical ribbon cables (${comp.cut}% port savings). Dev ResNet: ${comp.devResNet}% · Frozen Day-4: ${comp.d4ResNet}% · Search cost: ${comp.time}.${
                    !['full80', 'ladder20'].includes(compareMethod)
                      ? ' (Schematic map: green dots illustrate cross-strip scatter on occupied strips; exact metrics and strip counts are from Thesis Table 6-8.)'
                      : ''
                  }`}
            </p>
          </div>
        </div>

        {/* S73 Trap & Live Telemetry */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-4 flex flex-col justify-between gap-3">
          <div className="grid grid-cols-3 gap-2 font-mono text-center">
            <div className="rounded-xl bg-white dark:bg-slate-900 p-2.5 border border-slate-200 dark:border-slate-700">
              <div className="text-[10px] text-slate-500">Active Sensors</div>
              <div className="text-lg font-bold text-sky-500">
                {compareMethod === 'taguchi19'
                  ? stageIdx === 5 && includeS73
                    ? 20
                    : stage.activeSensors
                  : comp.sensors}
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-2.5 border border-slate-200 dark:border-slate-700">
              <div className="text-[10px] text-slate-500">Wiring Cut</div>
              <div className="text-lg font-bold text-emerald-500">
                {compareMethod === 'taguchi19' ? stage.portsCut : comp.cut}%
              </div>
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 p-2.5 border border-slate-200 dark:border-slate-700">
              <div className="text-[10px] text-slate-500">Day-4 F1</div>
              <div
                className={`text-lg font-bold ${
                  includeS73 && compareMethod === 'taguchi19' && stageIdx === 5 ? 'text-rose-500' : 'text-amber-500'
                }`}
              >
                {d4ScoreDisplay.toFixed(2)}%
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setCompareMethod('taguchi19');
              setStageIdx(5);
              setIncludeS73(!includeS73);
            }}
            className={`w-full px-3.5 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between gap-2 transition ${
              includeS73
                ? 'bg-rose-500/15 border-rose-500 text-rose-600 dark:text-rose-300'
                : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-amber-500'
            }`}
          >
            <span className="flex items-center gap-2 text-left">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
              <span>
                {includeS73
                  ? 'Overfitting Sensor S73 ADDED (Day-4 drops -10.53%!)'
                  : 'Test Overfitting Discovery: Toggle Sensor S73 (+0.018 dB)'}
              </span>
            </span>
            <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800">
              {includeS73 ? 'ON' : 'OFF'}
            </span>
          </button>
        </div>
      </div>

      {/* Unrolled 8 x 10 Socket Matrix */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 sm:p-5 text-slate-100 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-xs text-sky-400">
            <Cable className="w-4 h-4" />
            <span>Unrolled Forearm Socket · 8 Strips x 10 Magnetometers (S1–S80)</span>
          </div>
          <div className="flex flex-wrap gap-3 text-[11px] font-mono">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-emerald-500" /> Selected</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-sky-500/50" /> Locked Baseline</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-rose-500" /> Noise / Trap</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-slate-800 border border-slate-700" /> Pruned / Cable Cut</span>
          </div>
        </div>

        <div className="space-y-2 overflow-x-auto pb-1">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((strip) => {
            const stripActive =
              compareMethod === 'taguchi19'
                ? stage.activeStrips.includes(strip)
                : comp.stripsUsed.includes(strip);

            return (
              <div key={strip} className="flex items-center gap-2 min-w-[620px]">
                <div className="w-40 shrink-0 flex items-center justify-between pr-2">
                  <span
                    className={`font-mono text-xs font-bold ${
                      stripActive ? 'text-white' : strip === 3 ? 'text-rose-400 line-through' : 'text-slate-600 line-through'
                    }`}
                  >
                    Strip {strip}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">{STRIP_ANATOMY[strip]}</span>
                </div>

                {/* Cable Connector Pill */}
                <div
                  className={`w-12 text-center font-mono text-[9px] py-1 rounded border shrink-0 ${
                    stripActive
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300'
                      : 'bg-slate-900 border-slate-800 text-slate-600'
                  }`}
                >
                  {stripActive ? 'WIRED' : 'CUT'}
                </div>

                <div className="grid grid-cols-10 gap-1.5 flex-1">
                  {Array.from({ length: 10 }).map((_, localIdx) => {
                    const id = (strip - 1) * 10 + localIdx + 1;
                    const st = getSensorState(strip, localIdx);
                    const cls = {
                      selected: 'bg-emerald-500 text-slate-950 font-bold shadow shadow-emerald-500/30',
                      locked: 'bg-sky-500/30 text-sky-200 border border-sky-500/50',
                      baseline: 'bg-slate-800 text-slate-300 border border-slate-700',
                      scattered: 'bg-amber-400 text-slate-950 font-bold',
                      'strip-occupied': 'bg-amber-500/10 text-slate-500 border border-amber-500/20',
                      noise: 'bg-rose-500/25 text-rose-300 border border-rose-500/50',
                      trap: 'bg-rose-500 text-white font-bold animate-pulse',
                      pruned: 'bg-slate-900 text-slate-600 border border-slate-800',
                      off: 'bg-slate-950 text-slate-700 border border-slate-900',
                    }[st];

                    return (
                      <div
                        key={id}
                        className={`h-8 rounded-md flex items-center justify-center font-mono text-[10px] transition ${cls}`}
                        title={`Sensor S${id} (Strip ${strip})`}
                      >
                        S{id}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SOTA Benchmark Switcher */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            Compare Wiring Footprint vs. SOTA Feature Selectors (Thesis Table 6-8)
          </h4>
          <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
            Click any method to visualize socket cable routing above
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {BENCHMARK_METHODS.map((m) => (
            <button
              key={m.id}
              onClick={() => setCompareMethod(m.id)}
              className={`p-3 rounded-xl border text-left transition ${
                compareMethod === m.id
                  ? 'bg-sky-500/15 border-sky-500'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-sky-500/50'
              }`}
            >
              <div className="text-xs font-bold text-slate-900 dark:text-white truncate">{m.name}</div>
              <div className="mt-1 flex items-center justify-between font-mono text-[11px]">
                <span className="text-slate-500">{m.sensors}s / {m.strips} strips</span>
                <span className={m.cut >= 50 ? 'text-emerald-500 font-bold' : 'text-rose-400'}>-{m.cut}% ports</span>
              </div>
              <div className="mt-1 flex items-center justify-between font-mono text-[11px]">
                <span className="text-sky-500">Dev: {m.devResNet}%</span>
                <span className="text-amber-500 font-semibold">D4: {m.d4ResNet}%</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
