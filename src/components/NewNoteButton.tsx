import { useMutation } from 'convex/react';
import { api } from '../../convex/_generated/api';
import IconMingcutePlus from '~icons/mingcute/add-line';

type NewNoteButtonProps = {
  onNoteCreated?: (noteId: string) => void;
};

export function NewNoteButton({ onNoteCreated }: NewNoteButtonProps) {
  const createNote = useMutation(api.notes.create);

  const handleClick = async () => {
    const noteId = await createNote();
    if (onNoteCreated) {
      onNoteCreated(noteId);
    }
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
    >
      <IconMingcutePlus className="w-5 h-5" />
      New Note
    </button>
  );
}
