import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Country, StudentInfo } from './types';
import { generateStudentData } from './services/studentDataService';
import { getSampleImages } from './constants';
import Header from './components/Header';
import GeneratorControls from './components/GeneratorControls';
import CardPreview from './components/CardPreview';
import ImageSelector from './components/ImageSelector';
import EmailDisplay from './components/EmailDisplay';

declare global {
  interface Window {
    html2canvas: any;
    jspdf: any;
  }
}

const App: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<Country>('VIETNAM');
  const [sampleImages, setSampleImages] = useState<string[]>([]);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [studentData, setStudentData] = useState<StudentInfo | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const regenerateData = useCallback(() => {
    const data = generateStudentData(selectedCountry);
    setStudentData(data);
    // If we have sample images, pick a random one when regenerating data
    if (sampleImages.length > 0) {
      const idx = Math.floor(Math.random() * sampleImages.length);
      setSelectedImage(sampleImages[idx]);
    }
  }, [selectedCountry, sampleImages]);

  useEffect(() => {
    regenerateData();
  }, [regenerateData]);

  useEffect(() => {
    let mounted = true;
    getSampleImages().then(imgs => {
      if (mounted && imgs.length) {
        setSampleImages(imgs);
        // choose a random initial face
        const idx = Math.floor(Math.random() * imgs.length);
        setSelectedImage(imgs[idx]);
      }
    }).catch(() => { });
    return () => { mounted = false; };
  }, []);

  const handleDownloadImage = useCallback(() => {
    if (cardRef.current && window.html2canvas) {
      window.html2canvas(cardRef.current, {
        useCORS: true,
        scale: 2
      }).then((canvas: HTMLCanvasElement) => {
        const link = document.createElement('a');
        link.download = `${studentData?.university.name.replace(/\s/g, '_')}_Student_Card.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    }
  }, [studentData]);

  const handleDownloadPdf = useCallback(() => {
    if (cardRef.current && window.html2canvas && window.jspdf) {
      const { jsPDF } = window.jspdf;
      window.html2canvas(cardRef.current, {
        useCORS: true,
        scale: 2
      }).then((canvas: HTMLCanvasElement) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
          orientation: 'landscape',
          unit: 'px',
          format: [canvas.width, canvas.height]
        });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save(`${studentData?.university.name.replace(/\s/g, '_')}_Student_Card.pdf`);
      });
    }
  }, [studentData]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-indigo-500 to-blue-600 font-sans p-4 sm:p-8 flex flex-col items-center">
      <Header />
      <main className="w-full max-w-7xl mx-auto mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-8">
          <GeneratorControls
            selectedCountry={selectedCountry}
            onCountryChange={setSelectedCountry}
            onRegenerate={regenerateData}
            onDownloadImage={handleDownloadImage}
            onDownloadPdf={handleDownloadPdf}
          />
          {studentData && (
            <>
              <CardPreview
                ref={cardRef}
                studentData={studentData}
                profileImage={selectedImage}
              />
              <EmailDisplay email={studentData.email} country={studentData.country} />
            </>
          )}
        </div>
        <aside className="flex flex-col gap-8">
          <ImageSelector
            images={sampleImages}
            selectedImage={selectedImage}
            onImageSelect={setSelectedImage}
          />
          <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg text-center text-gray-600 text-sm">
            <p>Góp ý và thông tin update: <a href="#" className="text-blue-600 font-semibold hover:underline">Click here</a></p>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default App;
