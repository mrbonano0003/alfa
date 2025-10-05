import { useState, useRef } from 'react';
import { Upload, X, FileCheck, AlertCircle } from 'lucide-react';
import { parseCharacterFile, getImportedFieldsList } from '../utils/characterImportExport';
import type { Character } from '../types/character';

interface CharacterImportModalProps {
  onImport: (characterData: Partial<Character>) => void;
  onClose: () => void;
}

export function CharacterImportModal({ onImport, onClose }: CharacterImportModalProps) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [parsing, setParsing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewData, setPreviewData] = useState<Partial<Character> | null>(null);
  const [importedFields, setImportedFields] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = async (selectedFile: File) => {
    if (!selectedFile.name.endsWith('.json')) {
      setError('Please select a JSON file');
      return;
    }

    setFile(selectedFile);
    setError(null);
    setParsing(true);

    const { data, error: parseError } = await parseCharacterFile(selectedFile);

    if (parseError || !data) {
      setError(parseError || 'Failed to parse file');
      setParsing(false);
      return;
    }

    setPreviewData(data.character);
    setImportedFields(getImportedFieldsList(data.character));
    setParsing(false);
  };

  const handleImport = () => {
    if (previewData) {
      onImport(previewData);
      onClose();
    }
  };

  const fieldLabels: Record<string, string> = {
    name: 'First Name',
    last_name: 'Last Name',
    age: 'Age',
    sex: 'Sex',
    sexuality: 'Sexuality',
    nationality: 'Nationality',
    origin_location: 'Origin Location',
    traits: 'Traits',
    weaknesses: 'Weaknesses',
    core_goal: 'Core Goal',
    deep_need: 'Deep Need',
    greatest_fear: 'Greatest Fear',
    primary_wound: 'Primary Wound',
    occupation: 'Occupation',
    speech_style: 'Speech Style',
    silhouette: 'Silhouette',
    education: 'Education',
    arc_type: 'Arc Type',
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-xl">
          <h2 className="text-2xl font-bold text-gray-900">Import Character</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {!previewData ? (
            <>
              <div className="text-center mb-4">
                <p className="text-gray-600">
                  Upload a previously exported character file to pre-fill the form
                </p>
              </div>

              <div
                className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
                  dragActive
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json"
                  onChange={handleChange}
                  className="hidden"
                />

                <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-lg font-medium text-gray-900 mb-2">
                  Drop your character file here
                </p>
                <p className="text-sm text-gray-600 mb-4">or</p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
                >
                  Browse Files
                </button>
                <p className="text-xs text-gray-500 mt-4">Accepts .json files only</p>
              </div>

              {file && parsing && (
                <div className="flex items-center justify-center gap-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                  <p className="text-sm text-blue-800">Parsing character file...</p>
                </div>
              )}

              {error && (
                <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-red-800">Import Error</p>
                    <p className="text-sm text-red-700 mt-1">{error}</p>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                <FileCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-green-800">File parsed successfully</p>
                  <p className="text-sm text-green-700 mt-1">
                    Found character: {previewData.name} {previewData.last_name}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Character Preview</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Name:</span>
                      <span className="ml-2 text-gray-900">
                        {previewData.name} {previewData.last_name}
                      </span>
                    </div>
                    {previewData.age && (
                      <div>
                        <span className="font-medium text-gray-700">Age:</span>
                        <span className="ml-2 text-gray-900">{previewData.age}</span>
                      </div>
                    )}
                    {previewData.sex && (
                      <div>
                        <span className="font-medium text-gray-700">Sex:</span>
                        <span className="ml-2 text-gray-900">{previewData.sex}</span>
                      </div>
                    )}
                    {previewData.nationality && (
                      <div>
                        <span className="font-medium text-gray-700">Nationality:</span>
                        <span className="ml-2 text-gray-900">{previewData.nationality}</span>
                      </div>
                    )}
                  </div>

                  {previewData.traits && previewData.traits.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-gray-600 mb-1">TRAITS</p>
                      <div className="flex flex-wrap gap-1">
                        {previewData.traits.slice(0, 5).map((trait, idx) => (
                          <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                            {trait}
                          </span>
                        ))}
                        {previewData.traits.length > 5 && (
                          <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded">
                            +{previewData.traits.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {previewData.weaknesses && previewData.weaknesses.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-gray-600 mb-1">WEAKNESSES</p>
                      <div className="flex flex-wrap gap-1">
                        {previewData.weaknesses.slice(0, 5).map((weakness, idx) => (
                          <span key={idx} className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded">
                            {weakness}
                          </span>
                        ))}
                        {previewData.weaknesses.length > 5 && (
                          <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded">
                            +{previewData.weaknesses.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-2">
                  Fields to Import ({importedFields.length})
                </h3>
                <div className="bg-gray-50 rounded-lg p-4 max-h-48 overflow-y-auto">
                  <div className="grid grid-cols-2 gap-2">
                    {importedFields.map(field => (
                      <div key={field} className="flex items-center gap-2 text-xs text-gray-700">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                        {fieldLabels[field] || field}
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-600 mt-2">
                  Empty fields in your form will be populated with imported data
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setPreviewData(null);
                    setFile(null);
                    setError(null);
                    setImportedFields([]);
                  }}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
                >
                  Choose Different File
                </button>
                <button
                  onClick={handleImport}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
                >
                  Import Character
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
