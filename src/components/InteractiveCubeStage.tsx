import React, { useCallback, useEffect, useRef } from 'react';
import { CUBE_FACES } from '../data/cubeFaces';
import { CubeFaceMedia } from './CubeFaceMedia';

interface InteractiveCubeStageProps {
  currentFace: number;
  isAutoOrbit: boolean;
  onSelectFace: (index: number) => void;
  onPrevFace: () => void;
  onNextFace: () => void;
}

const CYCLE_MS = 12000;

const FACE_NORMALS: ReadonlyArray<readonly [number, number, number]> = [
  [0, 0, 1],   // 0: front
  [1, 0, 0],   // 1: right
  [0, 0, -1],  // 2: back
  [-1, 0, 0],  // 3: left
  [0, -1, 0],  // 4: top
  [0, 1, 0],   // 5: bottom
];

/** Returns the index of the cube face whose normal points closest to the viewer (+Z). */
function getNearestFaceIndex(rxDeg: number, ryDeg: number): number {
  const rx = (rxDeg * Math.PI) / 180;
  const ry = (ryDeg * Math.PI) / 180;
  const sinX = Math.sin(rx);
  const cosX = Math.cos(rx);
  const sinY = Math.sin(ry);
  const cosY = Math.cos(ry);

  let bestIndex = 0;
  let bestZ = -Infinity;

  for (let i = 0; i < FACE_NORMALS.length; i++) {
    const [nx, ny, nz] = FACE_NORMALS[i];
    const zAfterY = -nx * sinY + nz * cosY;
    const zAfterX = ny * sinX + zAfterY * cosX;
    if (zAfterX > bestZ) {
      bestZ = zAfterX;
      bestIndex = i;
    }
  }

  return bestIndex;
}

function normalizeDeltaAngle(target: number, current: number): number {
  const diff = ((((target - current) % 360) + 540) % 360) - 180;
  return current + diff;
}

function formatNormalizedAngle(deg: number): number {
  const norm = ((((deg % 360) + 540) % 360) - 180);
  return Math.round(norm);
}

export function InteractiveCubeStage({
  currentFace,
  isAutoOrbit,
  onSelectFace,
  onPrevFace,
  onNextFace,
}: InteractiveCubeStageProps) {
  const cubeRef = useRef<HTMLDivElement>(null);
  const coordsRef = useRef<HTMLSpanElement>(null);

  const rotXRef = useRef<number>(CUBE_FACES[0].rx);
  const rotYRef = useRef<number>(CUBE_FACES[0].ry);
  const isDraggingRef = useRef<boolean>(false);
  const dragDistanceRef = useRef<number>(0);
  const startPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const lastCycleTimeRef = useRef<number>(Date.now());
  const isFirstRenderRef = useRef<boolean>(true);

  const currentFaceRef = useRef(currentFace);
  currentFaceRef.current = currentFace;

  const isAutoOrbitRef = useRef(isAutoOrbit);
  isAutoOrbitRef.current = isAutoOrbit;

  const applyTransform = useCallback((animate: boolean) => {
    const cube = cubeRef.current;
    const coords = coordsRef.current;
    if (!cube) return;

    if (animate) {
      cube.classList.add('is-snapping');
    } else {
      cube.classList.remove('is-snapping');
    }

    cube.style.transform = `rotateX(${rotXRef.current.toFixed(1)}deg) rotateY(${rotYRef.current.toFixed(1)}deg)`;

    if (coords) {
      const displayX = formatNormalizedAngle(rotXRef.current);
      const displayY = formatNormalizedAngle(rotYRef.current);
      coords.textContent = `X: ${displayX}° • Y: ${displayY}°`;
    }
  }, []);

  // Snap cube smoothly whenever currentFace changes
  useEffect(() => {
    const target = CUBE_FACES[currentFace];
    if (!target) return;

    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      rotXRef.current = target.rx;
      rotYRef.current = target.ry;
      lastCycleTimeRef.current = Date.now();
      applyTransform(false);
      return;
    }

    rotXRef.current = normalizeDeltaAngle(target.rx, rotXRef.current);
    rotYRef.current = normalizeDeltaAngle(target.ry, rotYRef.current);
    lastCycleTimeRef.current = Date.now();
    applyTransform(true);
  }, [currentFace, applyTransform]);

  // Reset cycle timer when toggling auto-orbit on
  useEffect(() => {
    if (isAutoOrbit) {
      lastCycleTimeRef.current = Date.now();
    }
  }, [isAutoOrbit]);

  // Smooth 60fps auto-orbit animation loop
  useEffect(() => {
    let rafId = 0;
    let lastFrameTime = performance.now();

    const tick = (nowPerf: number) => {
      const dt = Math.min(nowPerf - lastFrameTime, 50);
      lastFrameTime = nowPerf;

      if (isAutoOrbitRef.current && !isDraggingRef.current) {
        const now = Date.now();
        if (now - lastCycleTimeRef.current >= CYCLE_MS) {
          lastCycleTimeRef.current = now;
          onSelectFace((currentFaceRef.current + 1) % CUBE_FACES.length);
        } else {
          // Equivalent to 0.05 deg per 16.67ms frame
          rotYRef.current += 0.05 * (dt / 16.667);
          applyTransform(false);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [applyTransform, onSelectFace]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    dragDistanceRef.current = 0;
    startPointerRef.current = { x: e.clientX, y: e.clientY };
    cubeRef.current?.classList.remove('is-snapping');
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - startPointerRef.current.x;
    const dy = e.clientY - startPointerRef.current.y;
    dragDistanceRef.current += Math.hypot(dx, dy);
    startPointerRef.current = { x: e.clientX, y: e.clientY };
    rotYRef.current += dx * 0.45;
    rotXRef.current -= dy * 0.45;
    applyTransform(false);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    lastCycleTimeRef.current = Date.now();
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (dragDistanceRef.current >= 6) {
      const nearestIndex = getNearestFaceIndex(rotXRef.current, rotYRef.current);
      if (nearestIndex !== currentFaceRef.current) {
        onSelectFace(nearestIndex);
      } else {
        const target = CUBE_FACES[nearestIndex];
        rotXRef.current = normalizeDeltaAngle(target.rx, rotXRef.current);
        rotYRef.current = normalizeDeltaAngle(target.ry, rotYRef.current);
        applyTransform(true);
      }
    }
  };

  const handleFaceClick = (faceIndex: number) => {
    if (dragDistanceRef.current < 6) {
      onSelectFace(faceIndex);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onPrevFace();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      onNextFace();
    }
  };

  return (
    <section
      aria-label="Cubo 3D interativo"
      className="lg:col-span-6 flex flex-col items-center justify-center gap-gutter-md sm:gap-gutter-lg rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-md sm:p-gutter-xl"
    >
      <div className="w-full flex items-center justify-between gap-gutter-sm">
        <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
          <span className="sm:hidden">ARRASTE O CUBO</span>
          <span className="hidden sm:inline">ARRASTE PARA GIRAR EM 3D</span>
        </span>
        <span
          ref={coordsRef}
          className="font-mono text-mono-sm text-light-primary tabular-nums shrink-0"
        >
          X: -10° • Y: 16°
        </span>
      </div>

      <div
        role="region"
        tabIndex={0}
        aria-label="Área interativa do cubo 3D. Arraste para girar ou use as setas do teclado."
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className="cube-scene w-full py-gutter-lg sm:py-gutter-xl flex items-center justify-center cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
      >
        <div ref={cubeRef} className="cube-object">
          {CUBE_FACES.map((face) => (
            <CubeFaceMedia key={face.id} face={face} onSelect={handleFaceClick} />
          ))}
        </div>
      </div>

      {/* Face Selector Controls (01 - 06) */}
      <div className="w-full flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
        <div
          className="w-full sm:w-auto flex flex-wrap items-center justify-between sm:justify-start gap-gutter-xs"
          role="group"
          aria-label="Selecionar face do cubo"
        >
          {CUBE_FACES.map((face) => {
            const active = face.id === currentFace;
            return (
              <button
                key={face.id}
                type="button"
                aria-pressed={active}
                aria-label={`Face ${face.num}: ${face.shortTitle}`}
                onClick={() => onSelectFace(face.id)}
                className={`inline-flex items-center justify-center rounded-full border px-gutter-sm sm:px-gutter-md py-gutter-xs font-mono text-mono-sm sm:text-mono-md transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-light-primary bg-light-primary text-light-on-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <span>{face.num}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-gutter-xs shrink-0">
          <button
            type="button"
            aria-label="Face anterior"
            onClick={onPrevFace}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <button
            type="button"
            aria-label="Próxima face"
            onClick={onNextFace}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
