
import React, { useState } from 'react';
import { analyzeVision, editVisionImage } from '../services/geminiService';

const VisionStudio: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [analysis, setAnalysis] = useState('');
  const [editPrompt, setEditPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMimeType(file.type);
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setAnalysis('');
        setResultImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const runAnalysis = async () => {
    if (!selectedImage) return;
    setIsLoading(true);
    try {
      const base64 = selectedImage.split(',')[1];
      const res = await analyzeVision(base64, mimeType);
      setAnalysis(res || 'Analysis complete, but no text returned.');
    } catch (e) {
      setAnalysis("Vision sensors obstructed. Try a different angle.");
    } finally {
      setIsLoading(false);
    }
  };

  const runEdit = async () => {
    if (!selectedImage || !editPrompt) return;
    setIsLoading(true);
    try {
      const base64 = selectedImage.split(',')[1];
      const res = await editVisionImage(base64, mimeType, editPrompt);
      if (res.imageUrl) setResultImage(res.imageUrl);
      if (res.text) setAnalysis(res.text);
    } catch (e) {
      setAnalysis("Creative engine failure. Refine your vision prompt.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-6">
        <div className="glass rounded-3xl p-6 md:p-8 space-y-6">
          <h2 className="oswald text-2xl font-bold uppercase gold-text">Visual Intelligence</h2>
          <div className="relative group overflow-hidden rounded-2xl aspect-video bg-slate-900 flex items-center justify-center border-2 border-dashed border-white/10 hover:border-red-600 transition-all">
            {selectedImage ? (
              <img src={selectedImage} alt="Preview" className="w-full h-full object-contain" />
            ) : (
              <div className="text-center p-8">
                <i className="fa-solid fa-cloud-arrow-up text-4xl text-slate-700 mb-4"></i>
                <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Upload Performance Asset</p>
              </div>
            )}
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileChange} 
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </div>

          <div className="flex gap-4">
            <button 
              onClick={runAnalysis}
              disabled={!selectedImage || isLoading}
              className="flex-1 py-4 glass border-white/10 hover:border-red-600 rounded-xl font-bold uppercase tracking-widest text-xs transition-all disabled:opacity-30"
            >
              Scan Reality
            </button>
          </div>

          <div className="space-y-4 pt-6 border-t border-white/10">
            <h3 className="oswald text-lg font-bold uppercase">Image Modification</h3>
            <textarea 
              value={editPrompt}
              onChange={(e) => setEditPrompt(e.target.value)}
              placeholder="e.g., 'Add a championship gold filter' or 'Make it look cinematic'"
              className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-red-600 h-24"
            />
            <button 
              onClick={runEdit}
              disabled={!selectedImage || !editPrompt || isLoading}
              className="w-full crimson-gradient py-4 rounded-xl text-white font-black uppercase tracking-widest siuuu-btn shadow-lg disabled:opacity-50"
            >
              Execute Redesign
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="glass rounded-3xl p-6 md:p-8 h-full flex flex-col">
          <h2 className="oswald text-2xl font-bold uppercase text-red-600 mb-6">Processing Output</h2>
          
          {isLoading ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-6">
              <div className="w-20 h-20 border-4 border-slate-800 border-t-red-600 rounded-full animate-spin"></div>
              <p className="text-slate-400 font-bold uppercase animate-pulse">Computing Matrix...</p>
            </div>
          ) : resultImage ? (
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img src={resultImage} alt="Result" className="w-full h-auto" />
              </div>
              <button 
                onClick={() => setResultImage(null)}
                className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl text-slate-400 text-xs font-bold uppercase"
              >
                Clear Result
              </button>
            </div>
          ) : analysis ? (
            <div className="bg-slate-900/50 border border-white/5 p-6 rounded-2xl flex-1 overflow-y-auto">
              <p className="text-slate-200 leading-relaxed font-light italic">"{analysis}"</p>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-slate-700 text-center p-8 italic">
              Awaiting visual data or commands to begin performance evaluation.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VisionStudio;
