import React, { useState, useMemo } from 'react';
import { Sliders, Sparkles, Activity } from 'lucide-react';

// Deterministic 2D data points forming 3 clusters + 2 outliers to illustrate RPS + HMB + RQ
const SAMPLES = [
  // Cluster A (sky)
  { x: 75, y: 78, cls: 0 }, { x: 88, y: 66, cls: 0 }, { x: 95, y: 84, cls: 0 },
  { x: 68, y: 92, cls: 0 }, { x: 82, y: 96, cls: 0 }, { x: 105, y: 74, cls: 0 },
  // Cluster B (emerald)
  { x: 215, y: 70, cls: 1 }, { x: 228, y: 82, cls: 1 }, { x: 205, y: 90, cls: 1 },
  { x: 238, y: 64, cls: 1 }, { x: 222, y: 98, cls: 1 }, { x: 196, y: 76, cls: 1 },
  // Cluster C (amber)
  { x: 148, y: 162, cls: 2 }, { x: 162, y: 174, cls: 2 }, { x: 136, y: 176, cls: 2 },
  { x: 156, y: 150, cls: 2 }, { x: 170, y: 160, cls: 2 }, { x: 142, y: 188, cls: 2 },
  // Sparse edge/outlier points that cause redundant rules without RPS/RQ
  { x: 34, y: 36, cls: 0, edge: true },
  { x: 268, y: 154, cls: 1, edge: true },
  { x: 118, y: 124, cls: 2, edge: true },
];

const BENCHMARKS = {
  uci: {
    title: '10 UCI Classification Benchmarks (Table V)',
    rows: [
      { algo: 'SODFNN (BS32) + DBN1 + RQ', m1: '91.65%', m2: '93.77%', m3: '~25% fewer rules', best: true },
      { algo: 'SODFNN (BS32) + DBN1', m1: '91.40%', m2: '93.63%', m3: 'Fast vectorized', best: false },
      { algo: 'MEFNN (Sample-wise Baseline)', m1: '91.50%', m2: '86.88%', m3: 'p = 0.0010 vs ours', best: false },
      { algo: 'XGBoost', m1: '90.01%', m2: '87.73%', m3: 'Black-box trees', best: false },
      { algo: 'SVM', m1: '91.11%', m2: '84.64%', m3: 'Black-box kernel', best: false },
      { algo: 'LSTM', m1: '90.80%', m2: '85.66%', m3: 'Black-box RNN', best: false },
    ],
    h1: 'Mean Acc',
    h2: 'Balanced Acc',
    h3: 'Efficiency / Note',
  },
  kmg: {
    title: 'KMG Hand-Gesture Benchmark (Table I, BS16)',
    rows: [
      { algo: 'SODFNN + DBN1 Base (w/o RPS/MGU)', m1: '99.96%', m2: '(6.9, 12)', m3: '0.871 s/ep', best: true },
      { algo: 'SODFNN + DBN1 + RQ (w/o RPS/MGU)', m1: '99.95%', m2: '(6.7, 11)', m3: '0.871 s/ep', best: true },
      { algo: 'SODFNN + RPS + MGU + DBN1 Base', m1: '99.89%', m2: '(5.4, 10)', m3: '0.784 s/ep', best: false },
      { algo: 'MEFNN (Baseline)', m1: '99.82%', m2: '(7.6, 8.7)', m3: '1.415 s/ep', best: false },
    ],
    h1: 'Accuracy',
    h2: 'Rules (L1, L2)',
    h3: 'Time / Epoch',
  },
  reg: {
    title: 'Time-Series Regression: S&P500 & Mackey-Glass (Tables II & III)',
    rows: [
      { algo: 'SODFNN (BS4) + DBN1 + RQ · S&P500', m1: '0.0240', m2: '(3.9, 7.8) = 11.7', m3: 'vs 17.3 MEFNN / 21 SAFL', best: true },
      { algo: 'SODFNN (BS4) + DBN1 + RQ · Mackey-Glass', m1: '0.1008', m2: '(4.1, 14.1) = 18.2', m3: '68.6 s vs 75.6 s MEFNN', best: true },
      { algo: 'MEFNN · S&P500 / Mackey-Glass', m1: '0.0237 / 0.0914', m2: '17.2 / 17.5', m3: 'Sample-wise baseline', best: false },
    ],
    h1: 'NDEI (Lower Better)',
    h2: 'Total Rules',
    h3: 'Comparison',
  },
};

const BS_CURVE = [
  { bs: 1, label: 'BS1 (MEFNN)', time: 1.68, acc: 91.50, rules: 42.9 },
  { bs: 4, label: 'BS4', time: 0.94, acc: 91.22, rules: 27.1 },
  { bs: 8, label: 'BS8', time: 0.72, acc: 91.42, rules: 23.3 },
  { bs: 16, label: 'BS16', time: 0.61, acc: 91.32, rules: 22.6 },
  { bs: 32, label: 'BS32 (Opt)', time: 0.56, acc: 91.65, rules: 21.9 },
  { bs: 64, label: 'BS64', time: 0.51, acc: 91.05, rules: 20.3 },
  { bs: 128, label: 'BS128', time: 0.50, acc: 90.65, rules: 19.7 },
  { bs: 256, label: 'BS256', time: 0.47, acc: 89.95, rules: 18.2 },
];

export default function SodfnnPaperLab() {
  const [useRPS, setUseRPS] = useState(true);
  const [useDBN1, setUseDBN1] = useState(true);
  const [rqThreshold, setRqThreshold] = useState(0.18);
  const [benchKey, setBenchKey] = useState('uci');
  const [bsIdx, setBsIdx] = useState(4); // BS32

  // Compute prototype rule circles dynamically based on RPS, DBN1, and RQ threshold
  const rules = useMemo(() => {
    const baseRules = useRPS
      ? [
          { id: 'R1', x: 85, y: 81, r: 36, firing: 0.88, cls: 0 },
          { id: 'R2', x: 217, y: 80, r: 36, firing: 0.85, cls: 1 },
          { id: 'R3', x: 152, y: 168, r: 36, firing: 0.82, cls: 2 },
          { id: 'R4', x: 118, y: 124, r: 24, firing: 0.14, cls: 2 },
          { id: 'R5', x: 34, y: 36, r: 22, firing: 0.08, cls: 0 },
        ]
      : [
          // Without RPS: rules anchor on early edge samples, creating overlapping/extra rules
          { id: 'R1', x: 34, y: 36, r: 28, firing: 0.12, cls: 0 },
          { id: 'R2', x: 75, y: 78, r: 30, firing: 0.76, cls: 0 },
          { id: 'R3', x: 105, y: 74, r: 26, firing: 0.24, cls: 0 },
          { id: 'R4', x: 238, y: 64, r: 30, firing: 0.70, cls: 1 },
          { id: 'R5', x: 268, y: 154, r: 24, firing: 0.09, cls: 1 },
          { id: 'R6', x: 136, y: 176, r: 30, firing: 0.72, cls: 2 },
          { id: 'R7', x: 170, y: 160, r: 25, firing: 0.21, cls: 2 },
          { id: 'R8', x: 118, y: 124, r: 22, firing: 0.15, cls: 2 },
        ];

    const list = useDBN1 ? baseRules : [...baseRules, { id: 'R_sat', x: 196, y: 76, r: 24, firing: 0.16, cls: 1 }];
    return list.map((rule) => ({
      ...rule,
      pruned: rule.firing < rqThreshold,
    }));
  }, [useRPS, useDBN1, rqThreshold]);

  const keptCount = rules.filter((r) => !r.pruned).length;
  const prunedCount = rules.length - keptCount;
  const clsColors = ['#38bdf8', '#10b981', '#f59e0b'];
  const bsPoint = BS_CURVE[bsIdx];
  const bench = BENCHMARKS[benchKey];

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-12 gap-5">
        {/* Interactive 2D Rule Evolution & RQ Playground */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-5 text-slate-100 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-sky-400 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              HMB Rule-Evolution & Rule Quantization (RQ) Playground
            </span>
            <span className="text-emerald-400">
              Active Rules: {keptCount} / {rules.length} ({prunedCount} pruned)
            </span>
          </div>

          <svg viewBox="0 0 300 215" className="w-full h-56 bg-slate-900/80 rounded-xl border border-slate-800">
            {/* Subtle coordinate grid */}
            {[60, 120, 180, 240].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="215" stroke="rgba(148,163,184,0.08)" />
            ))}
            {[50, 100, 150].map((y) => (
              <line key={y} x1="0" y1={y} x2="300" y2={y} stroke="rgba(148,163,184,0.08)" />
            ))}

            {/* Gaussian RBF Rule Influence Circles */}
            {rules.map((r) => (
              <g key={r.id} opacity={r.pruned ? 0.22 : 0.95}>
                <circle
                  cx={r.x}
                  cy={r.y}
                  r={r.r}
                  fill={r.pruned ? '#f43f5e' : clsColors[r.cls]}
                  fillOpacity={r.pruned ? 0.08 : 0.14}
                  stroke={r.pruned ? '#f43f5e' : clsColors[r.cls]}
                  strokeWidth={r.pruned ? 1.2 : 2}
                  strokeDasharray={r.pruned ? '4,3' : ''}
                />
                <circle cx={r.x} cy={r.y} r="3.5" fill={r.pruned ? '#f43f5e' : '#ffffff'} />
                <text
                  x={r.x + 6}
                  y={r.y - 6}
                  fill={r.pruned ? '#fda4af' : '#e2e8f0'}
                  fontSize="8.5"
                  fontFamily="monospace"
                >
                  {r.id} (λ={r.firing.toFixed(2)})
                </text>
              </g>
            ))}

            {/* Mini-batch data samples */}
            {SAMPLES.map((pt, i) => (
              <circle
                key={i}
                cx={pt.x}
                cy={pt.y}
                r={pt.edge ? 3 : 3.6}
                fill={clsColors[pt.cls]}
                stroke="#0f172a"
                strokeWidth="1"
              />
            ))}
          </svg>

          {/* Module Toggles & RQ Threshold Slider */}
          <div className="grid sm:grid-cols-2 gap-3">
            <button
              onClick={() => setUseRPS(!useRPS)}
              className={`px-3 py-2 rounded-xl border text-left text-xs transition ${
                useRPS
                  ? 'bg-sky-500/15 border-sky-500 text-sky-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400'
              }`}
            >
              <div className="font-mono font-bold">RPS + MGU: {useRPS ? 'ON' : 'OFF'}</div>
              <div className="text-[11px] opacity-80">Centroid-first sorting anchors rules in dense cores</div>
            </button>

            <button
              onClick={() => setUseDBN1(!useDBN1)}
              className={`px-3 py-2 rounded-xl border text-left text-xs transition ${
                useDBN1
                  ? 'bg-emerald-500/15 border-emerald-500 text-emerald-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400'
              }`}
            >
              <div className="font-mono font-bold">DBN1 (Layer 1): {useDBN1 ? 'ON' : 'OFF'}</div>
              <div className="text-[11px] opacity-80">Dynamic Batch Norm suppresses rule proliferation</div>
            </button>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between font-mono text-xs">
              <span className="text-amber-300">Post-Training Rule Quantization Threshold (Θ = Ave(λ) × Std(λ))</span>
              <span className="font-bold text-white">Θ = {rqThreshold.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0}
              max={0.40}
              step={0.02}
              value={rqThreshold}
              onChange={(e) => setRqThreshold(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        {/* Batch Size Trade-Off Explorer (Fig 5) */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-sky-500" />
                Batch Size Trade-Off (Paper Fig. 5)
              </h4>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-sky-500/15 text-sky-600 dark:text-sky-300 font-bold">
                {bsPoint.label}
              </span>
            </div>

            <input
              type="range"
              min={0}
              max={BS_CURVE.length - 1}
              step={1}
              value={bsIdx}
              onChange={(e) => setBsIdx(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between font-mono text-[9px] text-slate-500">
              {BS_CURVE.map((b, i) => (
                <button key={b.bs} onClick={() => setBsIdx(i)} className={i === bsIdx ? 'text-sky-500 font-bold' : ''}>
                  {b.bs}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 font-mono text-center">
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] text-slate-500">Time/Epoch</div>
                <div className="text-base font-bold text-emerald-500">{bsPoint.time.toFixed(2)}s</div>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] text-slate-500">10-UCI Acc</div>
                <div className="text-base font-bold text-sky-500">{bsPoint.acc.toFixed(2)}%</div>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] text-slate-500">Avg Rules</div>
                <div className="text-base font-bold text-amber-500">{bsPoint.rules.toFixed(1)}</div>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3.5 text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
            <div className="font-semibold text-slate-900 dark:text-white">Core Innovation: Training-Conscious HMB</div>
            <p className="leading-relaxed">
              Decouples <strong>sequential forward rule evolution</strong> from a single <strong>vectorized mini-batch backward pass</strong>, scaling linearly in input dimension O(M) vs O(M<sup>2</sup>) for RLS-based evolving systems. At <strong>BS32</strong>, training runs <strong>3x faster</strong> than sample-wise MEFNN with ~25% fewer rules and significantly higher Balanced Accuracy (+6.89%, p = 0.0010).
            </p>
          </div>
        </div>
      </div>

      {/* Benchmark Comparison Dashboard */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="w-4 h-4 text-sky-500" />
            {bench.title}
          </h4>
          <div className="flex gap-1.5">
            {[
              { id: 'uci', label: '10 UCI Benchmarks' },
              { id: 'kmg', label: 'KMG Dataset' },
              { id: 'reg', label: 'S&P500 & Mackey-Glass' },
            ].map((b) => (
              <button
                key={b.id}
                onClick={() => setBenchKey(b.id)}
                className={`px-3 py-1 rounded-lg font-mono text-xs transition ${
                  benchKey === b.id
                    ? 'bg-sky-500 text-slate-950 font-bold'
                    : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500">
                <th className="py-2 pr-4">Model</th>
                <th className="py-2 pr-4">{bench.h1}</th>
                <th className="py-2 pr-4">{bench.h2}</th>
                <th className="py-2">{bench.h3}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
              {bench.rows.map((r) => (
                <tr key={r.algo} className={r.best ? 'bg-emerald-500/10 font-bold' : ''}>
                  <td className="py-2.5 pr-4 text-slate-900 dark:text-white">{r.algo}</td>
                  <td className="py-2.5 pr-4 text-sky-600 dark:text-sky-400">{r.m1}</td>
                  <td className="py-2.5 pr-4 text-emerald-600 dark:text-emerald-400">{r.m2}</td>
                  <td className="py-2.5 text-slate-500 dark:text-slate-400 font-sans">{r.m3}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
