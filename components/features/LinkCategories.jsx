import React, { useState, useCallback, useMemo } from 'react';
import { 
  FolderPlus, 
  ChevronDown, 
  ChevronRight, 
  Edit2, 
  Trash2,
  GripVertical,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import * as Dialog from '@radix-ui/react-dialog';

/**
 * Link Categories Component
 * Organize links into collapsible categories
 */
const LinkCategories = React.memo(({ links, categories, onUpdate }) => {
  const [expandedCategories, setExpandedCategories] = useState(new Set());

  // Toggle category expansion
  const toggleCategory = useCallback((categoryId) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  }, []);

  // Group links by category - memoize the result to avoid unnecessary re-computations
  const { linksByCategory, uncategorized } = useMemo(() => {
    const linksByCategory = {};
    const uncategorized = [];

    links.forEach(link => {
      if (link.categoryId) {
        if (!linksByCategory[link.categoryId]) {
          linksByCategory[link.categoryId] = [];
        }
        linksByCategory[link.categoryId].push(link);
      } else {
        uncategorized.push(link);
      }
    });

    return { linksByCategory, uncategorized };
  }, [links]);

  return (
    <div className="space-y-4">
      {/* Categories */}
      {categories.map(category => (
        <CategorySection
          key={category.id}
          category={category}
          links={linksByCategory[category.id] || []}
          isExpanded={expandedCategories.has(category.id)}
          onToggle={() => toggleCategory(category.id)}
          onUpdate={onUpdate}
        />
      ))}

      {/* Uncategorized Links */}
      {uncategorized.length > 0 && (
        <CategorySection
          category={{ id: 'uncategorized', name: 'Uncategorized', icon: '📌' }}
          links={uncategorized}
          isExpanded={expandedCategories.has('uncategorized')}
          onToggle={() => toggleCategory('uncategorized')}
          onUpdate={onUpdate}
        />
      )}

      {/* Add Category Button */}
      <AddCategoryButton onUpdate={onUpdate} />
    </div>
  );
});

LinkCategories.displayName = 'LinkCategories';

/**
 * Category Section Component
 */
const CategorySection = React.memo(({ category, links, isExpanded, onToggle, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(category.name);
  const [icon, setIcon] = useState(category.icon || '📁');

  const handleSave = useCallback(async () => {
    try {
      await axios.patch(`/api/categories/${category.id}`, {
        name,
        icon
      });
      toast.success('Category updated');
      setIsEditing(false);
      onUpdate?.();
    } catch (error) {
      toast.error('Failed to update category');
    }
  }, [category.id, name, icon, onUpdate]);

  const handleDelete = useCallback(async () => {
    if (!confirm(`Delete category "${category.name}"? Links will be uncategorized.`)) {
      return;
    }

    try {
      await axios.delete(`/api/categories/${category.id}`);
      toast.success('Category deleted');
      onUpdate?.();
    } catch (error) {
      toast.error('Failed to delete category');
    }
  }, [category.name, category.id, onUpdate]);

  // Memoize the links list to prevent unnecessary re-renders
  const renderedLinks = useMemo(() => (
    links.map(link => (
      <div
        key={link.id}
        className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
      >
        <GripVertical className="w-4 h-4 text-gray-400" />
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-sm truncate">
            {link.title}
          </h4>
          <p className="text-xs text-gray-500 truncate">
            {link.url}
          </p>
        </div>
      </div>
    ))
  ), [links]);

  return (
    <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      {/* Category Header */}
      <div className="bg-gray-50 dark:bg-gray-800 p-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onToggle}
            className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          >
            {isExpanded ? (
              <ChevronDown className="w-5 h-5" />
            ) : (
              <ChevronRight className="w-5 h-5" />
            )}
          </button>

          {isEditing ? (
            <div className="flex-1 flex items-center gap-2">
              <input
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className="w-12 px-2 py-1 border rounded text-center"
                maxLength={2}
              />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 px-3 py-1 border rounded"
              />
              <button
                onClick={handleSave}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          ) : (
            <>
              <span className="text-xl">{icon}</span>
              <h3 className="flex-1 font-semibold text-gray-900 dark:text-white">
                {name}
              </h3>
              <span className="text-sm text-gray-500">
                {links.length} link{links.length !== 1 ? 's' : ''}
              </span>
            </>
          )}

          {!isEditing && category.id !== 'uncategorized' && (
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={handleDelete}
                className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded text-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Category Links */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 space-y-2 bg-white dark:bg-gray-900">
              {links.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  No links in this category
                </p>
              ) : (
                renderedLinks
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

CategorySection.displayName = 'CategorySection';

/**
 * Add Category Button & Modal
 */
const AddCategoryButton = React.memo(({ onUpdate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('📁');
  const [color, setColor] = useState('#3B82F6');

  const iconOptions = useMemo(() => ['📁', '🎯', '💼', '🎨', '🎵', '📱', '💡', '🎮', '📚', '🏆'], []);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();

    try {
      await axios.post('/api/categories', {
        name,
        icon,
        color
      });
      
      toast.success('Category created');
      setIsOpen(false);
      setName('');
      setIcon('📁');
      setColor('#3B82F6');
      onUpdate?.();
    } catch (error) {
      toast.error('Failed to create category');
    }
  }, [name, icon, color, onUpdate]);

  const handleIconClick = useCallback((emoji) => {
    setIcon(emoji);
  }, []);

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger asChild>
        <button className="w-full p-4 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors flex items-center justify-center gap-2 text-gray-600 dark:text-gray-400">
          <FolderPlus className="w-5 h-5" />
          <span>Add Category</span>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 rounded-xl p-6 w-full max-w-md z-50">
          <Dialog.Title className="text-xl font-bold mb-4">
            Create Category
          </Dialog.Title>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Icon Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Icon
              </label>
              <div className="flex gap-2 flex-wrap">
                {iconOptions.map(emoji => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => handleIconClick(emoji)}
                    className={`
                      w-12 h-12 text-2xl rounded-lg border-2 transition-colors
                      ${icon === emoji
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
                      }
                    `}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Category Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Social Media"
                required
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3 mt-6">
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  Cancel
                </button>
              </Dialog.Close>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Create
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
});

AddCategoryButton.displayName = 'AddCategoryButton';

export default LinkCategories;
