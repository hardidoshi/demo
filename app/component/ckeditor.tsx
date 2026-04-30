'use client';

import { CKEditor } from '@ckeditor/ckeditor5-react';

import {
  ClassicEditor,
                  Essentials,
                    Paragraph,
                    Bold,
                    Italic,
                    Underline,
                    Strikethrough,
                    Heading,
                    Link,
                    List,
                    Indent,
                    BlockQuote,
                    Table,
                    TableToolbar,
                    Font,
                    FontSize,
                    FontFamily,
                    FontColor,
                    FontBackgroundColor,
                    Alignment,
                    Image,
                    ImageToolbar,
                    ImageCaption,
                    ImageStyle,
                    ImageResize,
                    LinkImage,
                    Base64UploadAdapter,
                    MediaEmbed,
                    Undo,
                    FindAndReplace,
                    Highlight,
                    SpecialCharacters,
                    HorizontalLine,
                    PageBreak,
                    GeneralHtmlSupport,
                    SourceEditing
 
} from 'ckeditor5';

import 'ckeditor5/ckeditor5.css';

type Props = {
  value: string;
  onChange: (data: string) => void;
};


export default function RichEditor({
  value,
  onChange,
}: Props) {
  return (
    <CKEditor
      editor={ClassicEditor}
      data={value}
      config={{
        licenseKey: 'GPL',
        plugins: [
          Essentials,
                    Paragraph,
                    Bold,
                    Italic,
                    Underline,
                    Strikethrough,
                    Heading,
                    Link,
                    List,
                    Indent,
                    BlockQuote,
                    Table,
                    TableToolbar,
                    Font,
                    FontSize,
                    FontFamily,
                    FontColor,
                    FontBackgroundColor,
                    Alignment,
                    Image,
                    ImageToolbar,
                    ImageCaption,
                    ImageStyle,
                    ImageResize,
                    LinkImage,
                    Base64UploadAdapter,
                    MediaEmbed,
                    Undo,
                    FindAndReplace,
                    Highlight,
                    SpecialCharacters,
                    HorizontalLine,
                    PageBreak,
                    GeneralHtmlSupport,
                    SourceEditing
        ],

        toolbar: [
        "undo", "redo", "|",
                    "heading", "styles", "|",
                    "bold", "italic", "underline", "strikethrough", "|",
                    "fontSize", "fontFamily", "fontColor", "fontBackgroundColor", "|",
                    "alignment", "|",
                    "bulletedList", "numberedList", "outdent", "indent", "|",
                    "link", "insertTable", "uploadImage", "mediaEmbed", "|",
                    "blockQuote", "horizontalLine", "pageBreak", "|",
                    "findAndReplace", "highlight", "specialCharacters", "|",
                    "sourceEditing",
        ],
      }}
      onChange={(event, editor) => {
        const data = editor.getData();
        onChange(data);
      }}
    />
  );
}