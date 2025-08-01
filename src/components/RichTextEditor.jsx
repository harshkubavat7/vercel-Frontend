import React from 'react';

const RichTextEditor = ({ input, setInput }) => {
  const handleChange = (e) => {
    setInput({ ...input, description: e.target.value });
  };

  return (
    <textarea
      className="w-full p-2 border border-gray-300 rounded"
      rows={6}
      placeholder="Enter course description..."
      value={input.description}
      onChange={handleChange}
    />
  );
};

export default RichTextEditor;
