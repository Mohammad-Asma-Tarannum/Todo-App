import React from "react";

interface TodoInputProps {
  title: string;
  note: string;
  onTitleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onNoteChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAdd: () => void;
}


export default function TodoInput({ title, note, onTitleChange, onNoteChange, onAdd }: TodoInputProps) {
  return (
    <form className="flex flex-col gap-2 w-full" onSubmit={e => { e.preventDefault(); onAdd(); }}>
      <input
        className="bg-white border border-gray-300 text-lg font-mono px-3 py-2 outline-none focus:border-black transition-all duration-150"
        style={{ fontFamily: 'Roboto Mono, monospace' }}
        type="text"
        value={title}
        onChange={onTitleChange}
        placeholder="Title (required)"
        autoFocus
        required
      />
      <input
        className="bg-white border border-gray-300 text-base font-mono px-3 py-2 outline-none focus:border-black transition-all duration-150"
        style={{ fontFamily: 'Roboto Mono, monospace' }}
        type="text"
        value={note}
        onChange={onNoteChange}
        placeholder="Note (optional)"
      />
      <button
        className="mt-2 px-4 py-2 text-lg font-bold border border-black bg-white text-black hover:bg-gray-100 transition-all duration-150 self-start"
        type="submit"
      >
        Add
      </button>
    </form>
  );
}
