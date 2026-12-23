import { QMessageProps } from '../lib/QMessageProps';
type __VLS_Props = QMessageProps & {
    src: string;
    alt?: string;
    isFile?: boolean;
    fileName?: string;
    fileSize?: string;
    maxWidth?: string;
    maxHeight?: string;
    canDownload?: boolean;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    alt: string;
    isFile: boolean;
    fileName: string;
    fileSize: string;
    maxWidth: string;
    maxHeight: string;
    canDownload: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
