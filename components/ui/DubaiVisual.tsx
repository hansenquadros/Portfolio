'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { m } from 'framer-motion';
import * as THREE from 'three';

const HIGHLIGHTED_COUNTRIES = ['United Arab Emirates', 'India'];

const MARKERS = [
  {
    id: 'dubai',
    city: 'Dubai, UAE',
    label: 'Current',
    lat: 18,
    lng: 70,
    color: '#3B82F6',
    icon: 'briefcase',
  },
  {
    id: 'mangalore',
    city: 'Mangalore, India',
    label: 'Hometown',
    lat: 15,
    lng: 112,
    color: '#10B981',
    icon: 'home',
  },
];

export default function DubaiVisual() {
  const globeContainerRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<any>(null);
  const [GlobeComponent, setGlobeComponent] = useState<any>(null);
  const [countries, setCountries] = useState<any[]>([]);
  const [hovered, setHovered] = useState(false);

  // Dynamically import react-globe.gl (it uses window/THREE)
  useEffect(() => {
    let cancelled = false;

    Promise.all([
      import('react-globe.gl'),
      fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json').then(r => r.json()),
      import('topojson-client'),
    ]).then(([globeModule, topoData, topojson]) => {
      if (cancelled) return;
      const features = (topojson.feature(topoData, topoData.objects.countries) as any).features;
      setCountries(features);
      setGlobeComponent(() => globeModule.default);
    });

    return () => { cancelled = true; };
  }, []);

  const globeReady = useCallback(() => {
    if (!globeRef.current) return;
    const controls = globeRef.current.controls();
    controls.autoRotate = false;
    controls.enableZoom = false;

    // Point at Dubai
    globeRef.current.pointOfView({ lat: 25.2, lng: 55.3, altitude: 2.2 }, 0);
  }, []);

  const polygonCapColor = useCallback((feat: any) => {
    const name = feat.properties?.name;
    if (name === 'United Arab Emirates') return 'rgba(59, 130, 246, 0.35)';
    if (name === 'India') return 'rgba(16, 185, 129, 0.25)';
    return 'rgba(148, 163, 184, 0.08)';
  }, []);

  const polygonSideColor = useCallback((feat: any) => {
    const name = feat.properties?.name;
    if (name === 'United Arab Emirates') return 'rgba(59, 130, 246, 0.5)';
    if (name === 'India') return 'rgba(16, 185, 129, 0.4)';
    return 'rgba(148, 163, 184, 0.04)';
  }, []);

  const polygonStrokeColor = useCallback((feat: any) => {
    const name = feat.properties?.name;
    if (name === 'United Arab Emirates') return '#3B82F6';
    if (name === 'India') return '#10B981';
    return 'rgba(148, 163, 184, 0.15)';
  }, []);

  const polygonAltitude = useCallback((feat: any) => {
    return HIGHLIGHTED_COUNTRIES.includes(feat.properties?.name) ? 0.04 : 0.005;
  }, []);

  const htmlElement = useCallback((d: any) => {
    const el = document.createElement('div');
    el.style.pointerEvents = 'none';
    el.style.display = 'flex';
    el.style.flexDirection = 'column';
    el.style.alignItems = 'center';
    el.style.gap = '2px';

    const svgIcon = d.icon === 'briefcase'
      ? '<path stroke-linecap="round" stroke-linejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0"/>'
      : '<path stroke-linecap="round" stroke-linejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/>';

    el.innerHTML = `
      <div style="
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: ${d.color}22;
        border: 1.5px solid ${d.color};
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 10px ${d.color}44;
      ">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="${d.color}" style="width:10px;height:10px;">
          ${svgIcon}
        </svg>
      </div>
      <div style="
        font-family: var(--font-mono), monospace;
        font-size: 8px;
        white-space: nowrap;
        background: rgba(15,23,42,0.9);
        border: 1px solid ${d.color}66;
        border-radius: 4px;
        padding: 1px 5px;
        color: #94A3B8;
      ">
        <span style="color:${d.color};font-weight:600;">${d.label}</span> ${d.city}
      </div>
    `;
    return el;
  }, []);

  if (!GlobeComponent) {
    return (
      <div className="w-[280px] h-[280px] lg:w-[320px] lg:h-[320px] flex items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-accent-blue border-t-transparent" />
      </div>
    );
  }

  return (
    <m.div
      ref={globeContainerRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="cursor-grab active:cursor-grabbing [&_canvas]:!w-full [&_canvas]:!h-full"
      onMouseEnter={() => {
        setHovered(true);
        if (globeRef.current) {
          const controls = globeRef.current.controls();
          controls.autoRotate = true;
          controls.autoRotateSpeed = 1.2;
        }
      }}
      onMouseLeave={() => {
        setHovered(false);
        if (globeRef.current) {
          const controls = globeRef.current.controls();
          controls.autoRotate = false;
          globeRef.current.pointOfView({ lat: 25.2, lng: 55.3, altitude: 2.2 }, 1000);
        }
      }}
    >
      <div className="w-[280px] h-[280px] lg:w-[320px] lg:h-[320px]">
        <GlobeComponent
          ref={globeRef}
          width={320}
          height={320}
          backgroundColor="rgba(0,0,0,0)"
          globeMaterial={
            new THREE.MeshPhongMaterial({
              color: new THREE.Color(0x0f172a),
              opacity: 0.95,
              transparent: true,
            })
          }
          atmosphereColor="#3B82F6"
          atmosphereAltitude={0.2}
          polygonsData={countries}
          polygonCapColor={polygonCapColor}
          polygonSideColor={polygonSideColor}
          polygonStrokeColor={polygonStrokeColor}
          polygonAltitude={polygonAltitude}
          htmlElementsData={[]}
          htmlAltitude={0.08}
          htmlElement={htmlElement}
          onGlobeReady={globeReady}
        />
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-2">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-accent-blue shadow-[0_0_6px_rgba(59,130,246,0.6)]" />
          <span className="font-mono text-[10px] text-text-secondary">Dubai, UAE</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-accent-emerald shadow-[0_0_6px_rgba(16,185,129,0.6)]" />
          <span className="font-mono text-[10px] text-text-secondary">Mangalore, India</span>
        </div>
      </div>
    </m.div>
  );
}
