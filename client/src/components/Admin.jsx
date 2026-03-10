import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import axios from 'axios';

const Admin = () => {
    const [file, setFile] = useState(null);
    const [status, setStatus] = useState('idle'); // idle, uploading, success, error
    const [message, setMessage] = useState('');

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && selectedFile.type === 'application/pdf') {
            setFile(selectedFile);
            setStatus('idle');
            setMessage('');
        } else {
            setStatus('error');
            setMessage('Please select a valid PDF file.');
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setStatus('uploading');
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await axios.post('http://localhost:5000/api/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            setStatus('success');
            setMessage(`Successfully processed ${file.name}. ${response.data.details.chunks} chunks stored.`);
            setFile(null);
        } catch (error) {
            console.error('Upload error:', error);
            setStatus('error');
            setMessage(error.response?.data?.error || 'Failed to upload document.');
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100 max-w-2xl mx-auto w-full">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-800">Knowledge Base Manager</h2>
                <p className="text-slate-500 mt-2">Upload PDFs to train your AI support agent with company specific documentation.</p>
            </div>

            <div className="space-y-6">
                {/* Dropzone */}
                <label className={`
          relative flex flex-col items-center justify-center border-2 border-dashed rounded-3xl p-12 transition-all cursor-pointer
          ${status === 'uploading' ? 'opacity-50 cursor-not-allowed' : ''}
          ${file ? 'border-blue-400 bg-blue-50/30' : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'}
        `}>
                    <input
                        type="file"
                        className="hidden"
                        onChange={handleFileChange}
                        accept=".pdf"
                        disabled={status === 'uploading'}
                    />
                    <div className="flex flex-col items-center">
                        <div className={`p-4 rounded-2xl mb-4 ${file ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
                            {file ? <FileText size={40} /> : <Upload size={40} />}
                        </div>
                        <p className="font-semibold text-slate-700">
                            {file ? file.name : 'Click to select PDF or drag and drop'}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">Maximum size 10MB</p>
                    </div>
                </label>

                {/* Action Button */}
                <button
                    onClick={handleUpload}
                    disabled={!file || status === 'uploading'}
                    className={`
            w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold transition-all
            ${!file || status === 'uploading'
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30'}
          `}
                >
                    {status === 'uploading' ? (
                        <>
                            <Loader2 className="animate-spin" size={20} />
                            Processing Knowledge Base...
                        </>
                    ) : (
                        'Process and Sync Document'
                    )}
                </button>

                {/* Status Messages */}
                {status === 'success' && (
                    <div className="flex items-center gap-3 p-4 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100 animate-in fade-in slide-in-from-top-2 duration-300">
                        <CheckCircle2 size={20} />
                        <p className="text-sm font-medium">{message}</p>
                    </div>
                )}

                {status === 'error' && (
                    <div className="flex items-center gap-3 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 animate-in fade-in slide-in-from-top-2 duration-300">
                        <AlertCircle size={20} />
                        <p className="text-sm font-medium">{message}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Admin;
