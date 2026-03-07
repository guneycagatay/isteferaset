'use client';

import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

const ReactQuillComponent = ReactQuill as any;

export default function QuillEditor(props: any) {
    return <ReactQuillComponent {...props} />;
}
