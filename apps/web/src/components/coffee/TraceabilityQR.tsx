"use client";
// @ts-ignore
import { QRCodeSVG } from 'qrcode.react'; 
import { useState, useEffect } from 'react';

// ... resto del código que ya tienes
interface Props {
  productId: string;
  size?: number;
}

export default function TraceabilityQR({ productId, size = 128 }: Props) {
  // La URL que el usuario visitará al escanear
  const traceUrl = `${window.location.origin}/trace/${productId}`;

  return (
    <div className="flex flex-col items-center p-4 bg-white rounded-xl shadow-inner border border-stone-100">
      <QRCodeSVG 
        value={traceUrl} 
        size={size}
        fgColor="#44403c" // stone-800
        imageSettings={{
          src: "/favicon.ico", // Si tienes un logo pequeño, aparecerá en el centro
          height: 24,
          width: 24,
          excavate: true,
        }}
      />
      <p className="mt-2 text-[10px] font-mono text-stone-400 uppercase tracking-widest">
        Scan to Trace
      </p>
    </div>
  );
}