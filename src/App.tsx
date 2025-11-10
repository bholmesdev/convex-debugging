import { api } from '../convex/_generated/api';
import type { Id } from '../convex/_generated/dataModel';
import { Sidebar } from './components/Sidebar';
import { NewNoteButton } from './components/NewNoteButton';
import { NoteContent } from './components/NoteContent';
import { convexQuery } from "@convex-dev/react-query";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from 'react';

function App() {
  const [selectedNoteId, setSelectedNoteId] = useState<Id<'notes'> | null>(null);
  const { data: notes } = useSuspenseQuery(convexQuery(api.notes.list, {}));
  const { data: selectedNote } = useSuspenseQuery(convexQuery(api.notes.get, selectedNoteId ? { id: selectedNoteId } : 'skip'));

  const handleNoteCreated = (noteId: string) => {
    setSelectedNoteId(noteId as Id<'notes'>);
  };

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-950">
      <Sidebar
        notes={notes}
        selectedNoteId={selectedNoteId}
        onSelectNote={setSelectedNoteId}
      />
      <main className="flex-1 flex flex-col">
        <header className="p-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
          <NewNoteButton onNoteCreated={handleNoteCreated} />
        </header>
        <div className="flex-1 overflow-auto bg-white dark:bg-gray-900">
          <NoteContent noteId={selectedNoteId} body={selectedNote?.body ?? null} />
        </div>
      </main>
    </div>
  );
}

export default App;
