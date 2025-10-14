import React, { useState, useCallback, useMemo } from 'react';
import { 
  Trash2, 
  Archive, 
  ArchiveRestore, 
  Tag, 
  Download,
  Copy,
  X,
  CheckSquare,
  Square
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';

/**
 * Bulk Operations Component
 * Allows multi-select and bulk actions on links
 */
const BulkOperations = React.memo(({ links, onUpdate }) => {
  const [selectedLinks, setSelectedLinks] = useState([]);

  // Use callback to prevent unnecessary re-renders
  const toggleSelection = useCallback((linkId) => {
    setSelectedLinks(prev => {
      if (prev.includes(linkId)) {
        return prev.filter(id => id !== linkId);
      } else {
        return [...prev, linkId];
      }
    });
  }, []);

  // Select all links
  const selectAll = useCallback(() => {
    setSelectedLinks(links.map(link => link.id));
  }, [links]);

  // Deselect all links
  const deselectAll = useCallback(() => {
    setSelectedLinks([]);
  }, []);

  // Memoize selected link objects outside of callback
  const selectedLinkObjects = useMemo(() => 
    links.filter(link => selectedLinks.includes(link.id)),
    [links, selectedLinks]
  );

  // Use callback to prevent unnecessary re-renders
  const handleOperation = useCallback(async (operationType) => {
    try {
      if (operationType === 'delete') {
        if (!confirm(`Delete ${selectedLinks.length} links? This cannot be undone.`)) {
          return;
        }
        await Promise.all(
          selectedLinks.map(linkId =>
            axios.delete(`/api/links/${linkId}`)
          )
        );
        toast.success(`Deleted ${selectedLinks.length} links`);
      } else if (operationType === 'archive') {
        await Promise.all(
          selectedLinks.map(linkId =>
            axios.patch(`/api/links/${linkId}`, { archived: true })
          )
        );
        toast.success(`Archived ${selectedLinks.length} links`);
      } else if (operationType === 'unarchive') {
        await Promise.all(
          selectedLinks.map(linkId =>
            axios.patch(`/api/links/${linkId}`, { archived: false })
          )
        );
        toast.success(`Restored ${selectedLinks.length} links`);
      } else if (operationType === 'duplicate') {
        await Promise.all(
          selectedLinkObjects.map(link =>
            axios.post('/api/links', {
              ...link,
              title: `${link.title} (Copy)`,
              order: link.order + 1
            })
          )
        );
        toast.success(`Duplicated ${selectedLinks.length} links`);
      }
      
      setSelectedLinks([]);
      onUpdate?.();
    } catch (error) {
      console.error(`Bulk ${operationType} error:`, error);
      toast.error(`Failed to ${operationType} some links`);
    }
  }, [selectedLinkObjects, selectedLinks, onUpdate]);

  // Bulk delete
  const bulkDelete = useCallback(() => {
    handleOperation('delete');
  }, [handleOperation]);

  // Bulk archive
  const bulkArchive = useCallback(() => {
    handleOperation('archive');
  }, [handleOperation]);

  // Bulk unarchive
  const bulkUnarchive = useCallback(() => {
    handleOperation('unarchive');
  }, [handleOperation]);

  // Bulk duplicate
  const bulkDuplicate = useCallback(() => {
    handleOperation('duplicate');
  }, [handleOperation]);

  // Bulk export
  const bulkExport = useCallback(() => {
    const dataStr = JSON.stringify(selectedLinkObjects, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `niagalinks-export-${Date.now()}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    toast.success('Links exported successfully');
  }, [selectedLinkObjects]);

  // Memoize computed values to avoid unnecessary recalculations
  const { isAllSelected, isSomeSelected } = useMemo(() => ({
    isAllSelected: selectedLinks.length === links.length && links.length > 0,
    isSomeSelected: selectedLinks.length > 0
  }), [selectedLinks, links]);

  // Memoize the rendered links to prevent re-rendering when other props change
  const renderedLinks = useMemo(() => (
    links.map((link) => (
      <div
        key={link.id}
        className={`
          flex items-center gap-3 p-4 rounded-lg border transition-all
          ${selectedLinks.includes(link.id)
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
            : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
          }
        `}
      >
        <button
          onClick={() => toggleSelection(link.id)}
          className="flex-shrink-0"
        >
          {selectedLinks.includes(link.id) ? (
            <CheckSquare className="w-5 h-5 text-blue-500" />
          ) : (
            <Square className="w-5 h-5 text-gray-400" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 dark:text-white truncate">
            {link.title}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
            {link.url}
          </p>
        </div>

        {link.archived && (
          <span className="px-2 py-1 bg-gray-200 dark:bg-gray-700 text-xs rounded">
            Archived
          </span>
        )}
      </div>
    ))
  ), [links, selectedLinks, toggleSelection]);

  return (
    <div className="space-y-4">
      {/* Selection Header */}
      <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
        <div className="flex items-center gap-3">
          <button
            onClick={isAllSelected ? deselectAll : selectAll}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            {isAllSelected ? (
              <CheckSquare className="w-5 h-5 text-blue-500" />
            ) : (
              <Square className="w-5 h-5 text-gray-400" />
            )}
          </button>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {isSomeSelected ? (
              `${selectedLinks.length} selected`
            ) : (
              'Select links'
            )}
          </span>
        </div>

        {isSomeSelected && (
          <button
            onClick={deselectAll}
            className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          >
            Clear selection
          </button>
        )}
      </div>

      {/* Links List with Checkboxes */}
      <div className="space-y-2">
        {renderedLinks}
      </div>

      {/* Bulk Actions Bar */}
      <AnimatePresence>
        {isSomeSelected && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
          >
            <div className="bg-gray-900 dark:bg-gray-800 text-white rounded-2xl shadow-2xl p-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={bulkDelete}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                  title="Delete selected"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="text-sm font-medium">Delete</span>
                </button>

                <button
                  onClick={bulkArchive}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                  title="Archive selected"
                >
                  <Archive className="w-4 h-4" />
                  <span className="text-sm font-medium">Archive</span>
                </button>

                <button
                  onClick={bulkUnarchive}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                  title="Restore selected"
                >
                  <ArchiveRestore className="w-4 h-4" />
                  <span className="text-sm font-medium">Restore</span>
                </button>

                <button
                  onClick={bulkDuplicate}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                  title="Duplicate selected"
                >
                  <Copy className="w-4 h-4" />
                  <span className="text-sm font-medium">Duplicate</span>
                </button>

                <button
                  onClick={bulkExport}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
                  title="Export selected"
                >
                  <Download className="w-4 h-4" />
                  <span className="text-sm font-medium">Export</span>
                </button>

                <button
                  onClick={deselectAll}
                  className="p-2 hover:bg-gray-700 rounded-lg transition-colors ml-2"
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

BulkOperations.displayName = 'BulkOperations';

export default BulkOperations;
