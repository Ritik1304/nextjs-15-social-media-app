// "use client";

// import { EditorContent, useEditor } from "@tiptap/react";
// import StarterKit from "@tiptap/starter-kit";
// import Placeholder from "@tiptap/extension-placeholder";
// import { submitPost } from "./actions";
// import { useSession } from "@/app/(main)/SessionProvider";
// import UserAvatar from "@/components/UserAvatar";
// import { Button } from "@/components/ui/button";
// import "./styles.css"

// export default function  PostEditor() {
//   const { user } = useSession();

//   const editor = useEditor ({
//     extensions: [
//       StarterKit.configure({
//         bold: false,
//         italic: false,
//       }),
//       Placeholder.configure({
//         placeholder: "what's crack-a-lackin'?",
//       }),
//     ],
//      content: "",
//   immediatelyRender: false,
//   });

//   const input =
//     editor?.getText({
//       blockSeparator: "\n",
//     }) || "";

//   async function onSubmit() {
//     await submitPost(input);
//     editor?.commands.clearContent();
//   }
//   return (
//     <div className="bg-card flex flex-col gap-5 rounded-2xl p-5 shadow-sm">
//       <div className="flex gap-5">
//         <UserAvatar avatarUrl={user.avtarUrl} className="hidden sm:inline" />
//         <EditorContent 
//         editor={editor}
//         className="w-full max-h-80 overflow-auto bg-background border rounded-2xl px-5 py-3" 
//         />
//       </div>
//       <div className="flex justify-end">
//     <Button 
//       onClick={onSubmit}
//       disabled = {!input.trim()}
//       className="min-w-20"
//     >
//       Post
//       </Button>
//       </div>
//     </div>
//   );
// }


"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import { submitPost } from "./actions";
import { useSession } from "@/app/(main)/SessionProvider";
import UserAvatar from "@/components/UserAvatar";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import "./styles.css";

export default function PostEditor() {
  const { user } = useSession();
  const [input, setInput] = useState("");

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bold: false,
        italic: false,
      }),
      Placeholder.configure({
        placeholder: "what's crack-a-lackin'?",
      }),
    ],
    content: "",
    immediatelyRender: false,

    onUpdate({ editor }) {
      setInput(
        editor.getText({
          blockSeparator: "\n",
        })
      );
    },
  });

  async function onSubmit() {
    if (!input.trim()) return;

    await submitPost(input);
    editor?.commands.clearContent();
    setInput(""); // reset button state
  }

  return (
    <div className="bg-card flex flex-col gap-5 rounded-2xl p-5 shadow-sm">
      <div className="flex gap-5">
        <UserAvatar avatarUrl={user.avtarUrl} className="hidden sm:inline" />
        <EditorContent
          editor={editor}
          className="w-full max-h-80 overflow-auto bg-background border rounded-2xl px-5 py-3"
        />
      </div>
      <div className="flex justify-end">
        <Button
          onClick={onSubmit}
          disabled={!input.trim()}
          className="min-w-20"
        >
          Post
        </Button>
      </div>
    </div>
  );
}
