'use client';

import { QRCodeSVG } from 'qrcode.react';
import { Download, Share2, ExternalLink } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useRef } from 'react';

interface CoffeeQRProps {
  productId: string;
  productName: string;
}

export default function CoffeeQR({ productId, productName }: CoffeeQRProps) {
  const qrRef = useRef<SVGSVGElement>(null);
  const traceUrl = `${window.location.origin}/trace/${productId}`;

  const downloadQR = () => {
    const svg = qrRef.current;
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      canvas.width = 1000; // Alta resolución para impresión
      canvas.height = 1000;
      ctx?.drawImage(img, 0, 0, 1000, 1000);
      const pngFile = canvas.toDataURL("image/png");
      
      const downloadLink = document.createElement("a");
      downloadLink.download = `QR-KAFE-${productName.replace(/\s+/g, '-')}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
    };

    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <div className="bg-white p-6 rounded-[2.5rem] border border-stone-200 shadow-xl flex flex-col items-center text-center">
      <div className="bg-stone-50 p-4 rounded-3xl mb-4 border border-stone-100">
        <QRCodeSVG 
          ref={qrRef}
          value={traceUrl} 
          size={200}
          level="H" // High error correction
          includeMargin={true}
          imageSettings={{
            src: "/logo-icon.png", // Si tienes un iconito de logo
            x: undefined,
            y: undefined,
            height: 40,
            width: 40,
            excavate: true,
          }}
        />
      </div>

      <h3 className="font-bold text-stone-900 mb-1">QR de Trazabilidad</h3>
      <p className="text-xs text-stone-500 mb-6 max-w-[200px]">
        Escanea para verificar el origen inmutable en Blockchain.
      </p>

      <div className="grid grid-cols-2 gap-3 w-full">
        <Button variant="outline" size="sm" onClick={downloadQR} className="text-[10px]">
          <Download size={14} className="mr-1" /> PNG
        </Button>
        <Button variant="secondary" size="sm" onClick={() => window.open(traceUrl)} className="text-[10px]">
          <ExternalLink size={14} className="mr-1" /> Probar
        </Button>
      </div>
    </div>
  );
}