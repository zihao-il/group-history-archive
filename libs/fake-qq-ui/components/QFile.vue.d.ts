import { QMessageProps } from '../lib/QMessageProps';
type __VLS_Props = QMessageProps & {
    fileName: string;
    fileSize?: string;
    fileSrc?: string;
    iconSrc?: string;
    canDownload?: boolean;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {
    fileSize: string;
    canDownload: boolean;
    fileSrc: string;
    iconSrc: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
