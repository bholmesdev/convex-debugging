import { useEffect, useState } from 'react';
import type { Id } from '../../convex/_generated/dataModel';
import { getFirstLine } from '../utils/markdown';
import { formatRelativeTime } from '../utils/time';

type Note = {
  _id: Id<'notes'>;
  body: string;
  updatedAt: number;
};

type SidebarProps = {
  notes: Note[] | undefined;
  selectedNoteId: Id<'notes'> | null;
  onSelectNote: (noteId: Id<'notes'>) => void;
};

type NoteItemProps = {
  note: Note;
  isSelected: boolean;
  onClick: () => void;
};

function NoteItem({ note, isSelected, onClick }: NoteItemProps) {
  const [snippet, setSnippet] = useState<string>('');

  useEffect(() => {
    getFirstLine(note.body).then(setSnippet);
  }, [note.body]);

  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${isSelected ? 'bg-blue-50 dark:bg-blue-900/20' : ''
        }`}
    >
      <div className="font-medium text-gray-900 dark:text-gray-100 truncate">
        {snippet}
      </div>
      <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
        {formatRelativeTime(note.updatedAt)}
      </div>
    </button>
  );
}

export function Sidebar({ notes, selectedNoteId, onSelectNote }: SidebarProps) {
  if (!notes) {
    return (
      <div className="w-64 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4">
        Loading...
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="w-64 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 text-gray-500 dark:text-gray-400">
        No notes yet. Create one to get started!
      </div>
    );
  }

  return (
    <div className="w-64 border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 overflow-y-auto">
      {notes.map((note) => (
        <NoteItem
          key={note._id}
          note={note}
          isSelected={selectedNoteId === note._id}
          onClick={() => onSelectNote(note._id)}
        />
      ))}
    </div>
  );
}
