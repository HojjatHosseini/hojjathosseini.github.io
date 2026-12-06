# Hojjat Hosseini — Interactive Academic & Engineering Portfolio

Modern React + Vite + Tailwind CSS interactive CV built for GitHub Pages deployment at **`https://ithenoa.github.io`**.

## Highlights
- **Interactive 3-Dipole Magnetic Field Hero** inspired by implanted KineticoMyoGraphy (KMG) dipole physics
- **M.Sc. Thesis 4-Pillar Interactive Labs** (with explicit Table 1-1 prior lab asset vs. student contribution boundary):
  1. Synchronized EMK Platform & Task Decoupling + Exact Table B-6 Downsampling Curve
  2. Hardware-Aware Staircase Taguchi ($L_{16}$) 80-to-19 Sensor Pruning Sandbox & Pareto Frontier
  3. SOMFNN 11-Condition White-Box Rule Radar (Exact Table B-18) & Three-Lens XAI Inspector
  4. Online Dual-Gate Rebasing & Safety-Latch Control Simulator (69.4% D4 Streaming Replay Completion)
- **Publications with Explicit Authorship Attribution**: clearly separates 1st-author SODFNN work from co-authored team publications (IEEE Sensors Journal, ICROM 2024, ICIS 2024, Taguchi in-prep) with interactive demos, DOI links, and one-click BibTeX citations
- **Hardware, CAD & Custom Blueprint Gallery**: high-resolution assemblies alongside vector technical blueprints for solo mechanical/BIM projects

## Local Development
```bash
npm install
npm run dev
```

## Deploying to `ITHENOA.github.io`
1. Create a public GitHub repository named `ITHENOA.github.io` under `https://github.com/ITHENOA`.
2. Push this project to branch `main`.
3. In GitHub **Settings -> Pages -> Build and deployment**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds `./dist` and publishes automatically.
