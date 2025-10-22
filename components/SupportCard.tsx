
import React from 'react';
import { SparkleIcon, DownloadIcon } from './icons';

const SupportCard: React.FC = () => {
  return (
    <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl shadow-lg border border-blue-200">
      <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-3">
        <SparkleIcon className="w-6 h-6 text-yellow-500" />
        Extension Support
      </h3>
      <p className="text-gray-600 text-sm mb-4">
        To verify Google One with this student card:
      </p>
      <ol className="list-decimal list-inside text-gray-600 text-sm space-y-1.5">
        <li>Generate and download your student card</li>
        <li>Install the browser extension below</li>
        <li>Click the extension → <span className="font-semibold">Copy Info</span></li>
        <li>Click <span className="font-semibold text-blue-600">Verify Google One</span></li>
        <li>The extension will auto-fill</li>
        <li>Click upload your card and Done</li>
      </ol>
      <button className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-transform transform hover:scale-105 shadow-md">
        <DownloadIcon className="w-5 h-5" />
        Download Extension v1.0.4
      </button>
    </div>
  );
};

export default SupportCard;
