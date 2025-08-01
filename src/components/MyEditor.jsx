import React from "react";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { PlainTextPlugin } from "@lexical/react/LexicalPlainTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { $getRoot } from "lexical";

export default function MyEditor({ value, onChange }) {
  const initialConfig = {
    namespace: "MyPlainTextEditor",
    theme: {},
    onError(error) {
      throw error;
    },
  };

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <PlainTextPlugin
        contentEditable={
          <ContentEditable className="border p-4 min-h-[150px] outline-none" />
        }
        placeholder={
          <div className="text-gray-400">Enter description...</div>
        }
      />
      <HistoryPlugin />
      <OnChangePlugin
        onChange={(editorState) => {
          editorState.read(() => {
            const root = $getRoot();
            const plainText = root.getTextContent();
            onChange(plainText);
          });
        }}
      />
    </LexicalComposer>
  );
}
