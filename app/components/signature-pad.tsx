import React, { useState, useRef } from 'react';
import { Button } from '@chakra-ui/react';
import { PenTool } from 'react-feather';
import Card from './card';
import CardContent from './card-content';
import SignatureTemplates from './signature-templates';

const SignaturePad = () => {
  const [hasSignature, setHasSignature] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const applyTemplate = (templateSignature: string) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const img = new Image();
    img.onload = () => {
      // مسح الكانفاس أولاً
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // رسم القالب
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      setHasSignature(true);
    };
    img.src = templateSignature;
    setShowTemplates(false);
  };

  return (
    <div>
      <canvas ref={canvasRef} width={500} height={300} />
      <div className="actions">
        {/* استعراض القوالب */}
        <Button
          variant="outline"
          onClick={() => setShowTemplates(true)}
          className="flex items-center gap-2"
        >
          <PenTool className="w-4 h-4" />
          قوالب جاهزة
        </Button>
        {/* other action buttons here */}
      </div>
      {/* قوالب التوقيع */}
      {showTemplates && (
        <Card className="mt-6">
          <CardContent className="p-6">
            <SignatureTemplates
              onSelectTemplate={applyTemplate}
              onClose={() => setShowTemplates(false)}
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default SignaturePad;
