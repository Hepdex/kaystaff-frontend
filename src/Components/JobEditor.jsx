import React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { FaBold, FaItalic, FaUnderline, FaListUl, FaListOl, FaUndo, FaRedo } from "react-icons/fa";
import styles from "../Styles/JobEditor.module.css";

const JobEditor = ({ value = "", onChange }) => {
 const editor = useEditor({
  extensions: [StarterKit], // ✅ no duplicate
  content: value,
  onUpdate: ({ editor }) => {
    onChange && onChange(editor.getHTML());
  },
});

  if (!editor) return null;

  return (
    <div className={styles.editorWrapper}>
         <h3 className={styles.editorLabel}>Requirements</h3>
  
    <div className={styles.editorContainer}>
      <div className={styles.toolbar}>
       
        <button
            type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`${styles.button} ${editor.isActive("bold") ? styles.active : ""}`}
        >
          <FaBold />
        </button>
        <button
         type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`${styles.button} ${editor.isActive("italic") ? styles.active : ""}`}
        >
          <FaItalic />
        </button>
        <button
         type="button"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`${styles.button} ${editor.isActive("underline") ? styles.active : ""}`}
        >
          <FaUnderline />
        </button>
        <button
         type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`${styles.button} ${editor.isActive("bulletList") ? styles.active : ""}`}
        >
          <FaListUl />
        </button>
        <button
         type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`${styles.button} ${editor.isActive("orderedList") ? styles.active : ""}`}
        >
          <FaListOl />
        </button>
        <button  type="button" onClick={() => editor.chain().focus().undo().run()} className={styles.button}>
          <FaUndo />
        </button>
        <button  type="button" onClick={() => editor.chain().focus().redo().run()} className={styles.button}>
          <FaRedo />
        </button>
      </div>

      <div className={styles.editor}>
        
        <EditorContent editor={editor} />
      </div>
    </div>
      </div>
  );
};

export default JobEditor;
