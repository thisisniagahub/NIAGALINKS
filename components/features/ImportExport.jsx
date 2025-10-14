import React, { useState } from 'react';
import { Download, Upload, FileJson, FileSpreadsheet, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import * as Dialog from '@radix-ui/react-dialog';

/**
 * Import/Export Links Component
 * Allows users to backup and migrate their links
 */
const ImportExport = ({ userId, links, onUpdate }) => {
  const [isImporting, setIsImporting] = useState(false);
  const [importData, setImportData] = useState(null);
  const [importFormat, setImportFormat] = useState('json');

  // Export as JSON
  const exportJSON = () => {
    const data = {
      version: '1.0',
      exportedAt: new Date().toISOString(),
      links: links.map(({ id, userId, ...link }) => link), // Remove IDs for import
      metadata: {
        totalLinks: links.length,
        source: 'NIAGALINKS'
      }
    };

    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    downloadFile(blob, `niagalinks-backup-${Date.now()}.json`);
    
    toast.success('Links exported as JSON');
  };

  // Export as CSV
  const exportCSV = () => {
    const headers = ['Title', 'URL', 'Description', 'Order', 'Is Social', 'Archived'];
    const rows = links.map(link => [
      link.title,
      link.url,
      link.description || '',
      link.order,
      link.isSocial ? 'Yes' : 'No',
      link.archived ? 'Yes' : 'No'
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    downloadFile(blob, `niagalinks-links-${Date.now()}.csv`);
    
    toast.success('Links exported as CSV');
  };

  // Download file helper
  const downloadFile = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Handle file import
  const handleFileImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    
    reader.onload = async (e) => {
      try {
        const content = e.target.result;
        let parsedData;

        if (file.name.endsWith('.json')) {
          parsedData = JSON.parse(content);
          setImportData(parsedData);
        } else if (file.name.endsWith('.csv')) {
          parsedData = parseCSV(content);
          setImportData({ links: parsedData });
        } else {
          toast.error('Unsupported file format');
          return;
        }

        setIsImporting(true);
      } catch (error) {
        console.error('Import error:', error);
        toast.error('Failed to parse file');
      }
    };

    reader.readAsText(file);
  };

  // Parse CSV content
  const parseCSV = (content) => {
    const lines = content.split('\n');
    const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
    
    return lines.slice(1).filter(line => line.trim()).map((line, index) => {
      const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
      return {
        title: values[0] || `Imported Link ${index + 1}`,
        url: values[1] || '',
        description: values[2] || '',
        order: parseInt(values[3]) || index,
        isSocial: values[4]?.toLowerCase() === 'yes',
        archived: values[5]?.toLowerCase() === 'yes'
      };
    }).filter(link => link.url); // Only import links with URLs
  };

  // Confirm and execute import
  const confirmImport = async () => {
    if (!importData || !importData.links) {
      toast.error('No valid data to import');
      return;
    }

    try {
      const linksToImport = importData.links;
      
      // Import links one by one
      for (let i = 0; i < linksToImport.length; i++) {
        await axios.post('/api/links', {
          ...linksToImport[i],
          order: links.length + i // Append to existing links
        });
      }

      toast.success(`Imported ${linksToImport.length} links`);
      setIsImporting(false);
      setImportData(null);
      onUpdate?.();
    } catch (error) {
      console.error('Import error:', error);
      toast.error('Failed to import some links');
    }
  };

  return (
    <div className="space-y-6">
      {/* Export Section */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Export Links</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Export JSON */}
          <button
            onClick={exportJSON}
            className="flex items-center gap-3 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
          >
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <FileJson className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1 text-left">
              <div className="font-semibold">Export as JSON</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Full backup with all data
              </div>
            </div>
            <Download className="w-5 h-5 text-gray-400" />
          </button>

          {/* Export CSV */}
          <button
            onClick={exportCSV}
            className="flex items-center gap-3 p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all"
          >
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
              <FileSpreadsheet className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1 text-left">
              <div className="font-semibold">Export as CSV</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Excel compatible format
              </div>
            </div>
            <Download className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Import Section */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Import Links</h3>
        
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center">
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h4 className="font-semibold mb-2">Import from file</h4>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Supports JSON and CSV formats
          </p>
          
          <label className="inline-block">
            <input
              type="file"
              accept=".json,.csv"
              onChange={handleFileImport}
              className="hidden"
            />
            <span className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer inline-block">
              Choose File
            </span>
          </label>

          <div className="mt-4 text-xs text-gray-500">
            <p>JSON: Full backup from NIAGALINKS</p>
            <p>CSV: Title, URL, Description, Order, Is Social, Archived</p>
          </div>
        </div>

        {/* Import from other platforms */}
        <div className="mt-6">
          <h4 className="font-semibold mb-3">Import from other platforms</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <ImportFromPlatformButton platform="Linktree" />
            <ImportFromPlatformButton platform="Beacons" />
            <ImportFromPlatformButton platform="Bio.link" />
          </div>
        </div>
      </div>

      {/* Import Confirmation Modal */}
      <Dialog.Root open={isImporting} onOpenChange={setIsImporting}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md z-50">
            <Dialog.Title className="text-xl font-bold mb-4">
              Confirm Import
            </Dialog.Title>

            {importData && (
              <div className="space-y-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-semibold text-blue-900 dark:text-blue-100 mb-1">
                        Ready to import {importData.links?.length || 0} links
                      </p>
                      <p className="text-blue-700 dark:text-blue-300">
                        These will be added to your existing links.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Preview */}
                <div>
                  <h4 className="font-semibold mb-2">Preview:</h4>
                  <div className="max-h-48 overflow-y-auto space-y-2">
                    {importData.links?.slice(0, 5).map((link, index) => (
                      <div
                        key={index}
                        className="p-2 bg-gray-50 dark:bg-gray-700 rounded text-sm"
                      >
                        <div className="font-medium truncate">{link.title}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400 truncate">
                          {link.url}
                        </div>
                      </div>
                    ))}
                    {importData.links?.length > 5 && (
                      <p className="text-xs text-gray-500 text-center">
                        +{importData.links.length - 5} more links
                      </p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => {
                      setIsImporting(false);
                      setImportData(null);
                    }}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmImport}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Import Now
                  </button>
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

/**
 * Import from Platform Button
 */
const ImportFromPlatformButton = ({ platform }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger asChild>
        <button className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-sm font-medium">
          {platform}
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md z-50">
          <Dialog.Title className="text-xl font-bold mb-4">
            Import from {platform}
          </Dialog.Title>
          
          <div className="space-y-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              To import from {platform}:
            </p>
            
            <ol className="list-decimal list-inside space-y-2 text-sm">
              <li>Export your links from {platform}</li>
              <li>Save the file to your computer</li>
              <li>Upload the file using the import button above</li>
            </ol>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>Note:</strong> Make sure the file is in CSV or JSON format.
              </p>
            </div>

            <Dialog.Close asChild>
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Got it
              </button>
            </Dialog.Close>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default ImportExport;
