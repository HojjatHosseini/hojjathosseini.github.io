import React, { useState } from 'react';
import { Cpu, Layers, Cable } from 'lucide-react';
import { assetUrl } from '../../utils/asset';

const BLOCKS = [
  {
    id: 'gui',
    step: '01',
    name: 'MATLAB 2024b App GUI',
    role: 'Trajectory & Online Test Host',
    specs: [
      'Tab 1 (SIM): Arduino serial link (250k baud), manual & predefined trajectories, real-time 3-axis plots',
      'Tab 2 (Classification): CAN-FD strip connection, filloutliers spike filtering, live 5-class confusion chart',
      'Hardware host: Core i9-12900K, RTX 4070, 32 GB RAM (FUMCARE Lab)',
    ],
  },
  {
    id: 'actuation',
    step: '02',
    name: 'Arduino Mega2560 + Leadshine M542',
    role: '3-Channel Microstepping Control',
    specs: [
      'Arduino Mega2560 translates host setpoints into synchronized step/direction pulse trains',
      '3x Leadshine M542 microstepping drivers power 3 independent 2-phase NEMA-23 motors (1.8° step angle)',
      'Steel-wire 4-pulley rectangular loops convert motor rotation into smooth linear tendon motion',
    ],
  },
  {
    id: 'magnets',
    step: '03',
    name: '3x Encapsulated NdFeB Magnets',
    role: 'Implanted Tag Motion Replica',
    specs: [
      'N35-grade NdFeB magnets (3 mm × 6 mm) inside biocompatible titanium capsules',
      'Quasi-parallel motion paths modeled from fluoroscopy & ultrasound of clinical case (Daliri et al., 2023)',
      'Tag 1: Fingers (28 mm max) · Tag 2: Wrist (11 mm) · Tag 3: Thumb (19 mm)',
    ],
  },
  {
    id: 'pcbs',
    step: '04',
    name: '4x Custom 10-Sensor Magnetometer PCBs',
    role: '40x 3-Axis LIS3MDL + STM32G431',
    specs: [
      '10x STMicroelectronics LIS3MDL per PCB (±16 Gauss full-scale, 1711 LSB/Gauss sensitivity)',
      'Staggered 2×5 sensor geometry: 12 mm pitch, 10.3 mm row spacing, 6 mm offset for dense spatial coverage',
      'STM32G431KBU6 Cortex-M4 (170 MHz) with dual I2C buses (mergeable at 40 Hz; split for future 1 kHz)',
    ],
  },
  {
    id: 'canfd',
    step: '05',
    name: 'CAN-FD Daisy Chain -> PCAN-PCIe FD',
    role: 'Noise-Immune Real-Time Telemetry',
    specs: [
      'Differential CAN-FD daisy-chain bus linking all 4 custom PCBs to Peak System PCAN-PCI Express FD',
      'Deterministic 24.986 ms update interval (~40 Hz) streaming 4×10×3 = 120 raw axes -> 40 Euclidean norms',
      'Power budget: ~75 mW per board (recessive), ~400 mW across the 4-board sensing subsystem',
    ],
  },
];

export default function IcromPaperLab() {
  const [selectedId, setSelectedId] = useState('pcbs');
  const [viewImg, setViewImg] = useState('wiring');

  const active = BLOCKS.find((b) => b.id === selectedId);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-2.5 text-xs text-zinc-700 dark:text-zinc-200">
        <strong>Co-Authored FUMCARE Conference Paper (3rd Author):</strong> 1st Author B. Sarani (mechanical design) · 2nd Author M.-R. Gholami-Z (embedded/electrical) · 3rd Author H. Hosseini (CAD, MATLAB GUI testing &amp; evaluation) · PCBs acknowledged to Gh. Jafari.
      </div>
      {/* Interactive Signal-Flow Pipeline */}
      <div className="rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-[#070709] p-5 text-zinc-100 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span className="text-sky-400 font-bold flex items-center gap-1.5">
            <Cable className="w-4 h-4" />
            Interactive Mechatronic Closed-Loop Architecture (Click Any Stage)
          </span>
          <span className="text-emerald-400">KMG SNR: +4.17 dB vs sEMG -19.5 dB</span>
        </div>

        <div className="grid sm:grid-cols-5 gap-2">
          {BLOCKS.map((blk) => (
            <button
              key={blk.id}
              onClick={() => setSelectedId(blk.id)}
              className={`p-3 rounded-xl border text-left transition ${
                selectedId === blk.id
                  ? 'bg-sky-500/20 border-sky-400 text-white shadow-lg shadow-sky-500/15'
                  : 'bg-zinc-950 border-white/[0.09] text-zinc-400 hover:border-slate-600'
              }`}
            >
              <div className="font-mono text-[10px] text-sky-400">Stage {blk.step}</div>
              <div className="font-semibold text-xs text-white mt-0.5 leading-snug">{blk.name}</div>
              <div className="text-[10px] text-zinc-400 mt-1">{blk.role}</div>
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-zinc-950 border border-white/[0.09] p-4 space-y-2">
          <div className="flex items-center justify-between">
            <div className="font-display font-bold text-sm text-white">
              Stage {active.step} · {active.name}
            </div>
            <span className="font-mono text-[11px] text-emerald-400">{active.role}</span>
          </div>
          <ul className="space-y-1.5 text-xs text-zinc-300">
            {active.specs.map((s, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Hardware Visual Switcher */}
      <div className="rounded-2xl border border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-[#0d0d11] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-display font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-sky-500" />
            Paper Figures: Wiring Diagram, 3D CAD & Fabricated Prototype
          </div>
          <div className="flex gap-1.5 font-mono text-xs">
            {[
              { id: 'wiring', label: 'Wiring Diagram' },
              { id: 'cad', label: '3D SolidWorks CAD' },
              { id: 'proto', label: 'Physical Prototype' },
            ].map((v) => (
              <button
                key={v.id}
                onClick={() => setViewImg(v.id)}
                className={`px-3 py-1 rounded-lg transition ${
                  viewImg === v.id
                    ? 'bg-sky-500 text-zinc-950 font-bold'
                    : 'bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-white/[0.12] text-zinc-600 dark:text-zinc-300'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl overflow-hidden bg-white border border-zinc-200 dark:border-white/[0.12] p-2">
          <img
            src={
              viewImg === 'wiring'
                ? assetUrl('images/emulator-wiring.jpg')
                : viewImg === 'cad'
                ? assetUrl('images/emulator-cad.jpg')
                : assetUrl('images/emulator-proto.jpg')
            }
            alt={viewImg}
            className="w-full max-h-[340px] object-contain mx-auto"
          />
        </div>
      </div>
    </div>
  );
}
