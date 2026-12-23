import { QMessageProps } from '../lib/QMessageProps';
type __VLS_Props = QMessageProps & {
    src?: string;
    poster?: string;
    duration?: number | string;
    fileSize?: string;
    maxWidth?: string;
    maxHeight?: string;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    play: () => any;
    click: (event: MouseEvent) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onPlay?: (() => any) | undefined;
    onClick?: ((event: MouseEvent) => any) | undefined;
}>, {
    src: string;
    fileSize: string;
    maxWidth: string;
    maxHeight: string;
    poster: string;
    duration: string | number;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
