import React, { useState, useMemo } from 'react';
import { Cpu, Sliders, Activity } from 'lucide-react';
import { assetUrl } from '../../utils/asset';

// Exact mm tag displacements from IEEE Sensors Journal Table I
const GESTURES = [
  { id: 1, name: 'Grasp & Release', tag1: 28, tag2: 9, tag3: 11.6, lpeCR: [100, 100, 90, 80, 70], pooledCR: 88.0, pooledRTA: 96.62 },
  { id: 2, name: 'Wrist Flex/Ext', tag1: 11, tag2: 11, tag3: 12, lpeCR: [100, 100, 100, 100, 100], pooledCR: 100.0, pooledRTA: 100.0 },
  { id: 3, name: '4th & 5th Fingers', tag1: 21, tag2: 0, tag3: 2, lpeCR: [100, 100, 100, 40, 70], pooledCR: 82.0, pooledRTA: 94.69 },
  { id: 4, name: 'Tripod Pinch', tag1: 7, tag2: 3, tag3: 19, lpeCR: [100, 100, 90, 90, 90], pooledCR: 94.0, pooledRTA: 98.32 },
  { id: 5, name: 'Rest', tag1: 0, tag2: 0, tag3: 0, lpeCR: [100, 100, 100, 100, 100], pooledCR: 100.0, pooledRTA: 100.0 },
];

const LPE_POINTS = [
  { deg: 0, shiftMm: 0.0 },
  { deg: 30, shiftMm: 1.5 },
  { deg: 60, shiftMm: 3.0 },
  { deg: 90, shiftMm: 4.5 },
  { deg: 120, shiftMm: 6.0 },
];

// Tables III & IV exact results
const CLASSIFIERS = {
  static: [
    { name: 'QDA', st: 0.035, ct: 1.051, rta: 99.16, cr: 100.0, best: true },
    { name: 'DNN', st: 0.061, ct: 1.077, rta: 96.94, cr: 75.0, best: false },
    { name: 'kNN', st: 0.082, ct: 1.081, rta: 95.16, cr: 77.5, best: false },
    { name: 'NN', st: 0.100, ct: 1.109, rta: 93.77, cr: 62.5, best: false },
    { name: 'SVM', st: 0.101, ct: 1.113, rta: 92.65, cr: 57.5, best: false },
  ],
  dynamic: [
    { name: 'DNN', st: 0.034, ct: 1.059, rta: 98.66, cr: 100.0, best: true },
    { name: 'kNN', st: 0.047, ct: 1.064, rta: 98.09, cr: 95.0, best: false },
    { name: 'QDA', st: 0.060, ct: 1.069, rta: 96.92, cr: 90.0, best: false },
    { name: 'NN', st: 0.051, ct: 1.097, rta: 98.03, cr: 82.5, best: false },
    { name: 'SVM', st: 0.082, ct: 1.156, rta: 94.07, cr: 40.0, best: false },
  ],
};

export default function EmulatorPaperLab() {
  const [gestureId, setGestureId] = useState(1);
  const [lpeIdx, setLpeIdx] = useState(0);
  const [protocol, setProtocol] = useState('dynamic');

  const gesture = GESTURES.find((g) => g.id === gestureId);
  const lpe = LPE_POINTS[lpeIdx];

  // Compute simulated 40-sensor (4 boards x 10 sensors) dipole field heatmap
  const sensorHeatmap = useMemo(() => {
    const tags = [
      { pos: gesture.tag1 + lpe.shiftMm, track: 0.5 },
      { pos: gesture.tag2 + lpe.shiftMm, track: 1.8 },
      { pos: gesture.tag3 + lpe.shiftMm, track: 3.1 },
    ];
    const boards = [];
    for (let b = 0; b < 4; b++) {
      const sensors = [];
      for (let s = 0; s < 10; s++) {
        const sx = s * 3.8; // 0 to 34.2 mm span
        let field = 0;
        for (const tg of tags) {
          const dx = sx - tg.pos;
          const dy = (b - tg.track) * 8;
          const dist3 = Math.pow(dx * dx + dy * dy + 65, 1.5);
          field += 1600 / dist3;
        }
        sensors.push(Math.min(1, field));
      }
      boards.push(sensors);
    }
    return boards;
  }, [gesture, lpe]);

  const currentCR = gesture.lpeCR[lpeIdx];

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-2.5 text-xs text-slate-700 dark:text-slate-200">
        <strong>Co-Authored FUMCARE Paper (3rd Author):</strong> 1st Author M.-R. Gholami-Z (EE / STM32H743 &amp; online pipeline) · 2nd Author B. Sarani (ME / Mechanical testbed, repo owner) · 3rd Author H. Hosseini (experimental &amp; system support) · PCBs acknowledged to Gh. Jafari.
      </div>
      <div className="grid lg:grid-cols-12 gap-5">
        {/* Virtual 3-Tag Mechanical Emulator & 40-Sensor Heatmap */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-5 text-slate-100 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-sky-400 font-bold">Virtual 3-Tag Muscle Emulator & 40-Sensor Array</span>
            <span className="text-emerald-400">&lt;0.5% Norm SD (50-Trial Repeatability)</span>
          </div>

          {/* Gesture Buttons */}
          <div className="flex flex-wrap gap-1.5">
            {GESTURES.map((g) => (
              <button
                key={g.id}
                onClick={() => setGestureId(g.id)}
                className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] border transition ${
                  gestureId === g.id
                    ? 'bg-sky-500 text-slate-950 border-sky-500 font-bold'
                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-sky-500/60'
                }`}
              >
                {g.name}
              </button>
            ))}
          </div>

          {/* 3 Quasi-Parallel Wire Tracks */}
          <div className="space-y-2.5 rounded-xl bg-slate-900/90 border border-slate-800 p-3.5">
            {[
              { name: 'Tag 1 (Fingers · FDS-4)', val: gesture.tag1, color: '#38bdf8' },
              { name: 'Tag 2 (Wrist · FCR)', val: gesture.tag2, color: '#10b981' },
              { name: 'Tag 3 (Thumb · FDS-2)', val: gesture.tag3, color: '#f59e0b' },
            ].map((track) => {
              const totalMm = track.val + lpe.shiftMm;
              const pct = Math.min(92, (totalMm / 36) * 86 + 6);
              return (
                <div key={track.name} className="space-y-1">
                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-slate-300">{track.name}</span>
                    <span style={{ color: track.color }}>
                      {track.val.toFixed(1)} mm {lpe.shiftMm > 0 ? `+ ${lpe.shiftMm.toFixed(1)} mm LPE` : ''}
                    </span>
                  </div>
                  <div className="relative h-5 rounded-full bg-slate-950 border border-slate-800 flex items-center px-2">
                    <div className="w-full h-0.5 bg-slate-700" />
                    {/* Baseline marker */}
                    <div
                      className="absolute top-1 bottom-1 w-0.5 bg-slate-500"
                      style={{ left: `${(lpe.shiftMm / 36) * 86 + 6}%` }}
                    />
                    {/* Titanium-encapsulated NdFeB Magnet */}
                    <div
                      className="absolute h-3.5 w-7 rounded-full border border-white/60 shadow transition-all duration-300 flex overflow-hidden"
                      style={{ left: `calc(${pct}% - 14px)` }}
                    >
                      <div className="w-1/2 bg-sky-500" />
                      <div className="w-1/2 bg-rose-500" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 40-Sensor Heatmap (4 PCBs x 10 LIS3MDL) */}
          <div className="space-y-1.5">
            <div className="flex justify-between font-mono text-[10px] text-slate-400">
              <span>40-Magnetometer Norm Heatmap (4 PCBs × 10 LIS3MDL, 40 Hz)</span>
              <span>||B|| Scalar Input</span>
            </div>
            <div className="space-y-1">
              {sensorHeatmap.map((board, bIdx) => (
                <div key={bIdx} className="flex items-center gap-1.5">
                  <span className="w-12 font-mono text-[10px] text-slate-400">PCB {bIdx + 1}</span>
                  <div className="grid grid-cols-10 gap-1 flex-1">
                    {board.map((v, sIdx) => (
                      <div
                        key={sIdx}
                        className="h-5 rounded transition-colors duration-300"
                        style={{
                          backgroundColor: `rgba(56, 189, 248, ${(0.12 + v * 0.88).toFixed(2)})`,
                          border: v > 0.65 ? '1px solid rgba(255,255,255,0.5)' : '1px solid rgba(30,41,59,0.8)',
                        }}
                        title={`Board ${bIdx + 1} Sensor ${sIdx + 1}: ${(v * 100).toFixed(0)}%`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Socket-Fixed LPE Shift Slider */}
          <div className="pt-1 space-y-1.5">
            <div className="flex justify-between font-mono text-xs">
              <span className="text-amber-300">Socket-Fixed LPE Baseline Shift (0°–120°)</span>
              <span className="font-bold">
                {lpe.deg}° ({lpe.shiftMm.toFixed(1)} mm) · Live CR:{' '}
                <span className={currentCR < 75 ? 'text-rose-400' : 'text-emerald-400'}>{currentCR}%</span>
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={LPE_POINTS.length - 1}
              step={1}
              value={lpeIdx}
              onChange={(e) => setLpeIdx(Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between font-mono text-[10px] text-slate-400">
              {LPE_POINTS.map((p, i) => (
                <button key={p.deg} onClick={() => setLpeIdx(i)} className={i === lpeIdx ? 'text-amber-400 font-bold' : ''}>
                  {p.deg}° ({p.shiftMm}mm)
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Static vs Dynamic Benchmark & Embedded STM32 Twin */}
        <div className="lg:col-span-5 space-y-4">
          {/* Static vs Dynamic Protocol Table */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-sky-500" />
                Static vs. Dynamic Protocol
              </h4>
              <div className="flex gap-1">
                <button
                  onClick={() => setProtocol('static')}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] ${
                    protocol === 'static' ? 'bg-sky-500 text-slate-950 font-bold' : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700'
                  }`}
                >
                  Static
                </button>
                <button
                  onClick={() => setProtocol('dynamic')}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] ${
                    protocol === 'dynamic' ? 'bg-emerald-500 text-slate-950 font-bold' : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700'
                  }`}
                >
                  Dynamic
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-[11px]">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500">
                    <th className="py-1.5">Model</th>
                    <th className="py-1.5">ST (ms)</th>
                    <th className="py-1.5">RTA (%)</th>
                    <th className="py-1.5">CR (%)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800">
                  {CLASSIFIERS[protocol].map((c) => (
                    <tr key={c.name} className={c.best ? 'bg-emerald-500/10 font-bold' : ''}>
                      <td className="py-2 text-slate-900 dark:text-white">{c.name}</td>
                      <td className="py-2 text-sky-600 dark:text-sky-400">{Math.round(c.st * 1000)}</td>
                      <td className="py-2 text-amber-600 dark:text-amber-400">{c.rta.toFixed(2)}</td>
                      <td className="py-2 text-emerald-600 dark:text-emerald-400">{c.cr.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[11px] text-slate-600 dark:text-slate-300">
              {protocol === 'dynamic'
                ? 'Dynamic transition training lifts compact DNN Completion Rate from 75.0% -> 100.0% (+25 pp, p = 0.0051) with fastest Selection Time (34 ms).'
                : 'Under endpoint-only Static training, QDA dominates with 100% CR (significantly higher than all other classifiers, p <= 0.017).'}
            </p>
          </div>

          {/* Embedded STM32H743VIT6 Verification Card */}
          <div className="rounded-2xl border border-emerald-500/30 bg-slate-50 dark:bg-[#1e293b] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-emerald-500" />
                PC vs. STM32H743VIT6 (200 Paired LPE Trials)
              </h4>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold">
                98.3% Sync
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] text-slate-500">Host PC (MATLAB)</div>
                <div className="mt-1 font-bold text-sky-500">RTA: 97.41%</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">CR: 91.0% · CT: 1.016s</div>
              </div>
              <div className="rounded-xl bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] text-slate-500">STM32 Cortex-M7 (480MHz)</div>
                <div className="mt-1 font-bold text-emerald-500">RTA: 97.17%</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">CR: 84.0% · CT: 1.078s</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-slate-600 dark:text-slate-300">
              <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">15,749 Params</span>
              <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">63.0 kB FP32</span>
              <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">851 mW Board Power</span>
              <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">25 ms Cycle</span>
            </div>
          </div>
        </div>
      </div>

      {/* Extracted CAD Preview */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-3">
          <div className="font-mono text-[11px] text-sky-500 mb-2 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" /> SolidWorks 3D CAD of Magnetic-Tag Emulator
          </div>
          <img src={assetUrl('images/emulator-cad.jpg')} alt="Emulator CAD" className="w-full h-44 object-contain bg-white rounded-xl" />
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#1e293b] p-3">
          <div className="font-mono text-[11px] text-emerald-500 mb-2 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5" /> Fabricated Physical Testbed Prototype
          </div>
          <img src={assetUrl('images/emulator-proto.jpg')} alt="Emulator Prototype" className="w-full h-44 object-cover rounded-xl" />
        </div>
      </div>
    </div>
  );
}
