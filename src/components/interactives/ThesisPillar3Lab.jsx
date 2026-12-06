import React, { useState } from 'react';
import { Eye, Sparkles, ShieldCheck } from 'lucide-react';

// Exact normalized firing strengths across 6 stored rules (R1-R4 Layer 1, R5-R6 Layer 2) from Thesis Table B-18
const CONDITIONS = [
  { id: 'RE', label: 'Rest', type: 'Static', n: 3562, firing: [100, 26.5, 28.9, 25.1, 90.8, 61.1], note: 'Table B-18: Uniquely peaks at R1 (100%) while R2/R3/R4 stay between 25.1%–28.9%, preventing spurious accidental triggers during rest.' },
  { id: 'FI', label: 'Fist', type: 'Static', n: 1801, firing: [65.4, 72.1, 75.6, 48.1, 71.4, 94.7], note: 'Table B-18: Balanced Layer-1 activation (65.4%–75.6%) funneled through Layer-2 differentiator rule R6 (94.7%).' },
  { id: 'HO', label: 'Hand Open', type: 'Static', n: 1614, firing: [78.8, 45.1, 83.1, 30.1, 100, 45.1], note: 'Table B-18: Peak Layer-2 R5 activation (100%) paired with extensor-linked R3 (83.1%), cleanly separating from R6-dominant grips.' },
  { id: 'WU', label: 'Wrist Up', type: 'Static', n: 1202, firing: [62.8, 87.9, 100, 30.7, 68.4, 100], note: 'Table B-18: Co-peaks extensor rule R3 (100%) and Layer-2 rule R6 (100%) during wrist extension.' },
  { id: 'WD', label: 'Wrist Down', type: 'Static', n: 984, firing: [97.7, 25.1, 57.2, 15.5, 78.1, 83.2], note: 'Table B-18: Concentrates sharply on R1 (97.7%) with low R2/R4 (25.1% / 15.5%) and strong R6 (83.2%), opposing Wrist Up.' },
  { id: 'PI', label: 'Pinch', type: 'Static', n: 1222, firing: [70.4, 48.8, 90.0, 42.8, 93.5, 56.5], note: 'Table B-18: Combines high R3 (90.0%) and Layer-2 R5 (93.5%) without saturating Tripod-specialist R4 (42.8%).' },
  { id: 'TR', label: 'Tripod', type: 'Static', n: 1382, firing: [51.9, 43.3, 66.2, 100, 86.6, 68.3], note: 'Table B-18: Uniquely saturates fine-digit rule R4 (100%), cleanly isolating 3-finger Tripod geometry.' },
  { id: 'LI', label: 'Thumb Up', type: 'Static', n: 1699, firing: [50.1, 100, 97.0, 53.0, 88.3, 65.4], note: 'Table B-18: Peaking specialist firing on R2 (100%) paired with R3 (97.0%) vs <29% R2 in Rest/Wrist Down/Pointing.' },
  { id: 'PO', label: 'Pointing', type: 'Static', n: 1104, firing: [86.4, 27.9, 64.7, 34.3, 79.0, 81.6], note: 'Table B-18: High R1 (86.4%) + R6 (81.6%) and low R2 (27.9%) trajectory distinguishing index extension.' },
  { id: 'ELB', label: 'Elbow Flex/Ext', type: 'Dynamic', n: 2536, firing: [63.6, 60.5, 86.1, 53.0, 85.3, 70.7], note: 'Table B-18: Dynamic arm transition spanning multi-rule overlap, highlighting why Dual-Gate Latching is essential.' },
  { id: 'SUP', label: 'Forearm Sup/Pron', type: 'Dynamic', n: 1868, firing: [72.2, 62.3, 85.6, 33.4, 81.7, 76.8], note: 'Table B-18: Continuous forearm rotation trajectory across changing geomagnetic field vectors.' },
];

const RULE_LABELS = ['R1 (L1-1)', 'R2 (L1-2)', 'R3 (L1-3)', 'R4 (L1-4)', 'R5 (L2-1)', 'R6 (L2-2)'];

const STRIP_IG = [
  { strip: 'S1', ig: 20.77, drop: 5.00 },
  { strip: 'S2', ig: 17.4, drop: 4.15 },
  { strip: 'S3', ig: 15.8, drop: 2.50 },
  { strip: 'S4', ig: 12.2, drop: 1.65 },
  { strip: 'S5', ig: 15.7, drop: 1.80 },
  { strip: 'S6', ig: 13.8, drop: 2.10 },
  { strip: 'S7', ig: 18.1, drop: 3.30 },
  { strip: 'S8', ig: 21.93, drop: 4.19 },
];

const HEAD_COMPARISON = {
  sigmoid: [
    { model: 'SOMFNN (4,2) + RQ', devF1: 80.95, d4Match: 64.91, d4Global: 47.97, highlight: true, note: 'Avg 4.0 rules · Best D4 Matched-90°' },
    { model: 'RBF-SVM', devF1: 81.25, d4Match: 63.45, d4Global: 47.97, highlight: false, note: 'Black-box kernel' },
    { model: 'XGBoost', devF1: 81.19, d4Match: 63.02, d4Global: 48.56, highlight: false, note: 'Tree ensemble' },
    { model: 'Compact MLP', devF1: 81.19, d4Match: 63.33, d4Global: 47.01, highlight: false, note: '425 params · Black-box' },
  ],
  pca: [
    { model: 'SOMFNN (4,2) + RQ', devF1: 79.03, d4Match: 63.75, d4Global: 46.30, highlight: true, note: 'Avg 4.89 rules' },
    { model: 'RBF-SVM', devF1: 79.69, d4Match: 60.90, d4Global: 49.51, highlight: false, note: 'Black-box kernel' },
    { model: 'XGBoost', devF1: 79.44, d4Match: 64.28, d4Global: 49.68, highlight: false, note: 'Tree ensemble' },
    { model: 'Compact MLP', devF1: 79.18, d4Match: 60.31, d4Global: 48.25, highlight: false, note: 'Black-box' },
  ],
};

export default function ThesisPillar3Lab() {
  const [lens, setLens] = useState('somfnn');
  const [condId, setCondId] = useState('TR');
  const [repr, setRepr] = useState('sigmoid');

  const cond = CONDITIONS.find((c) => c.id === condId);

  // Build 6-axis radar polygon
  const cx = 150;
  const cy = 140;
  const maxR = 96;
  const axisPoint = (idx, pct) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / 6;
    const r = (pct / 100) * maxR;
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
  };

  const polyPoints = cond.firing.map((v, i) => axisPoint(i, v).join(',')).join(' ');

  return (
    <div className="space-y-6">
      {/* Three-Lens Scientific Separation Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs">
        <span className="text-amber-800 dark:text-amber-200">
          <strong>Three Independent XAI Lenses:</strong> Signal physics (fCWT), intrinsic white-box inference (SOMFNN), and post-hoc feature attribution (MLP Integrated Gradients) are evaluated separately—not conflated as one model.
        </span>
        <div className="flex gap-1.5">
          {[
            { id: 'somfnn', label: '1. Intrinsic SOMFNN Radar' },
            { id: 'ig', label: '2. Post-Hoc MLP IG + Sanity' },
            { id: 'repr', label: '3. Sigmoid-16 vs PCA-16' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setLens(t.id)}
              className={`px-3 py-1.5 rounded-lg font-mono text-[11px] font-semibold transition ${
                lens === t.id
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {lens === 'somfnn' && (
        <div className="grid lg:grid-cols-12 gap-5">
          {/* 11-Condition Selector */}
          <div className="lg:col-span-4 space-y-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-4">
            <div className="font-mono text-[11px] uppercase text-slate-500 dark:text-slate-400">
              Select Condition (18,974 Test Windows)
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {CONDITIONS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCondId(c.id)}
                  className={`px-2.5 py-2 rounded-lg text-xs font-mono border text-left transition ${
                    condId === c.id
                      ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500/50'
                  }`}
                >
                  <div className="truncate">{c.label}</div>
                  <div className="text-[9px] opacity-75">{c.type} · N={c.n}</div>
                </button>
              ))}
            </div>
            <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {cond.note}
            </div>
          </div>

          {/* 6-Axis Radar + Cascaded (4,2) 8-Path Visualizer */}
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
            {/* Radar SVG */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 text-slate-100 flex flex-col items-center">
              <div className="w-full flex justify-between text-xs font-mono mb-1">
                <span className="text-amber-400 font-bold">{cond.label} Fingerprint</span>
                <span className="text-slate-400">Normalized %</span>
              </div>
              <svg viewBox="0 0 300 280" className="w-full max-w-[290px]">
                {[25, 50, 75, 100].map((ring) => (
                  <polygon
                    key={ring}
                    points={[0, 1, 2, 3, 4, 5].map((i) => axisPoint(i, ring).join(',')).join(' ')}
                    fill="none"
                    stroke="rgba(148,163,184,0.2)"
                    strokeDasharray={ring === 100 ? '' : '3,3'}
                  />
                ))}
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const [x2, y2] = axisPoint(i, 100);
                  const [lx, ly] = axisPoint(i, 120);
                  return (
                    <g key={i}>
                      <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="rgba(148,163,184,0.22)" />
                      <text
                        x={lx}
                        y={ly}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fontSize="10"
                        fontFamily="monospace"
                        fill={i < 4 ? '#38bdf8' : '#f59e0b'}
                      >
                        {RULE_LABELS[i]}
                      </text>
                    </g>
                  );
                })}
                <polygon
                  points={polyPoints}
                  fill="rgba(245, 158, 11, 0.25)"
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                />
                {cond.firing.map((v, i) => {
                  const [px, py] = axisPoint(i, v);
                  return (
                    <g key={i}>
                      <circle cx={px} cy={py} r="4.2" fill={i < 4 ? '#38bdf8' : '#f59e0b'} />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Cascaded 4 x 2 = 8 Composite Paths */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-4 text-slate-100 flex flex-col justify-between">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-sky-400 font-bold">Cascaded (4,2) -&gt; 8 Paths</span>
                <span className="text-emerald-400">880 Params · 0.21 ms PC Infer</span>
              </div>

              <svg viewBox="0 0 280 210" className="w-full h-52">
                {/* Edges L1 -> L2 */}
                {[0, 1, 2, 3].map((i) =>
                  [0, 1].map((j) => {
                    const strength = (cond.firing[i] / 100) * (cond.firing[4 + j] / 100);
                    return (
                      <line
                        key={`${i}-${j}`}
                        x1="92"
                        y1={32 + i * 48}
                        x2="195"
                        y2={68 + j * 76}
                        stroke={strength > 0.55 ? '#f59e0b' : '#38bdf8'}
                        strokeOpacity={0.12 + strength * 0.85}
                        strokeWidth={1 + strength * 3.2}
                      />
                    );
                  })
                )}
                {/* Layer 1 Nodes */}
                {[0, 1, 2, 3].map((i) => (
                  <g key={`l1-${i}`}>
                    <rect
                      x="22"
                      y={16 + i * 48}
                      width="70"
                      height="32"
                      rx="8"
                      fill="#0f172a"
                      stroke="#38bdf8"
                      strokeWidth={cond.firing[i] > 80 ? 2.2 : 1}
                    />
                    <text x="57" y={36 + i * 48} textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="monospace">
                      R{i + 1}: {cond.firing[i].toFixed(0)}%
                    </text>
                  </g>
                ))}
                {/* Layer 2 Nodes */}
                {[0, 1].map((j) => (
                  <g key={`l2-${j}`}>
                    <rect
                      x="195"
                      y={52 + j * 76}
                      width="72"
                      height="34"
                      rx="8"
                      fill="#0f172a"
                      stroke="#f59e0b"
                      strokeWidth={cond.firing[4 + j] > 80 ? 2.2 : 1}
                    />
                    <text x="231" y={73 + j * 76} textAnchor="middle" fill="#fef3c7" fontSize="10" fontFamily="monospace">
                      R{5 + j}: {cond.firing[4 + j].toFixed(0)}%
                    </text>
                  </g>
                ))}
              </svg>

              <p className="text-[11px] font-mono text-slate-400 leading-relaxed">
                Avoids ANFIS grid explosion (2<sup>16</sup> = 65,536 rules) via self-organizing clustering: only 6 stored nodes expand into 8 Cartesian product pathways (Λ<sub>ij</sub> = λ<sub>i</sub><sup>1</sup> · λ<sub>j</sub><sup>2</sup>). DBN folds analytically into W<sub>fold</sub> for zero inference overhead.
              </p>
            </div>
          </div>
        </div>
      )}

      {lens === 'ig' && (
        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Eye className="w-4 h-4 text-sky-500" />
                MLP Integrated Gradients (135 Dev Windows, 100-node Gauss-Legendre)
              </h4>
              <span className="font-mono text-[11px] text-sky-500">Fig. 6-4 Attribution vs Perturbation</span>
            </div>

            <div className="space-y-2.5">
              {STRIP_IG.map((row) => (
                <div key={row.strip} className="grid grid-cols-12 items-center gap-2 font-mono text-xs">
                  <span className="col-span-1 font-bold text-slate-800 dark:text-slate-200">{row.strip}</span>
                  <div className="col-span-6 flex items-center gap-2">
                    <div className="flex-1 h-3 rounded bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div className="h-full bg-sky-500" style={{ width: `${(row.ig / 24) * 100}%` }} />
                    </div>
                    <span className="w-12 text-right text-sky-600 dark:text-sky-400">{row.ig.toFixed(1)}</span>
                  </div>
                  <div className="col-span-5 flex items-center gap-2">
                    <div className="flex-1 h-3 rounded bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div className="h-full bg-amber-500" style={{ width: `${(row.drop / 5.5) * 100}%` }} />
                    </div>
                    <span className="w-12 text-right text-amber-600 dark:text-amber-400">-{row.drop.toFixed(2)}</span>
                  </div>
                </div>
              ))}
              <div className="flex justify-end gap-4 text-[10px] font-mono text-slate-500 pt-1">
                <span className="text-sky-500">Blue: Mean |IG| Attribution</span>
                <span className="text-amber-500">Amber: Target-Logit Drop on Strip Occlusion</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-emerald-500/30 bg-slate-50 dark:bg-[#1e293b] p-5 space-y-3">
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold text-sm">
              <ShieldCheck className="w-4 h-4" />
              Adebayo Sanity Check Passed
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono text-center">
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] text-slate-500">Rand-Weight r</div>
                <div className="text-lg font-bold text-emerald-500">0.0433</div>
                <div className="text-[9px] text-slate-400">± 0.0716</div>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] text-slate-500">IG Additivity Err</div>
                <div className="text-lg font-bold text-sky-500">0.0005%</div>
                <div className="text-[9px] text-slate-400">Max 0.0298%</div>
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Replacing trained weights with random parameters collapses attribution correlation to near zero (r = 0.0433), confirming that Strip 8 (21.93) and Strip 1 (20.77) attributions genuinely reflect learned model sensitivity rather than input-edge bias.
            </p>
          </div>
        </div>
      )}

      {lens === 'repr' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-sky-500" />
                Bounded Sigmoid-16 Hypercube vs. Linear PCA-16 (Thesis Table 6-6)
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Constraining latent features to [0, 1]<sup>16</sup> stabilizes Gaussian rule widths without orthogonal axis mixing, propelling SOMFNN + RQ to the top frozen Day-4 Matched-90° score (64.91%).
              </p>
            </div>
            <div className="flex gap-1.5">
              <button
                onClick={() => setRepr('sigmoid')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold ${
                  repr === 'sigmoid' ? 'bg-sky-500 text-slate-950' : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700'
                }`}
              >
                Encoder + Sigmoid-16
              </button>
              <button
                onClick={() => setRepr('pca')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold ${
                  repr === 'pca' ? 'bg-sky-500 text-slate-950' : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700'
                }`}
              >
                Encoder + PCA-16
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500">
                  <th className="py-2 pr-4">Classifier Head</th>
                  <th className="py-2 pr-4">Dev Macro-F1</th>
                  <th className="py-2 pr-4">Day-4 Matched 90°</th>
                  <th className="py-2 pr-4">Day-4 Global</th>
                  <th className="py-2">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                {HEAD_COMPARISON[repr].map((r) => (
                  <tr key={r.model} className={r.highlight ? 'bg-emerald-500/10 font-bold' : ''}>
                    <td className="py-2.5 pr-4 text-slate-900 dark:text-white">{r.model}</td>
                    <td className="py-2.5 pr-4 text-sky-600 dark:text-sky-400">{r.devF1.toFixed(2)}%</td>
                    <td className="py-2.5 pr-4 text-emerald-600 dark:text-emerald-400">{r.d4Match.toFixed(2)}%</td>
                    <td className="py-2.5 pr-4 text-amber-600 dark:text-amber-400">{r.d4Global.toFixed(2)}%</td>
                    <td className="py-2.5 text-slate-500 dark:text-slate-400 font-sans">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
