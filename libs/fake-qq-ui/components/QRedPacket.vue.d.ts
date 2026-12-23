import { QMessageProps } from '../lib/QMessageProps';
type __VLS_Props = QMessageProps & {
    variant?: 'lucky' | 'exclusive' | 'command';
    title?: string;
    opened?: boolean;
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    click: (event: MouseEvent) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClick?: ((event: MouseEvent) => any) | undefined;
}>, {
    title: string;
    opened: boolean;
    variant: "lucky" | "exclusive" | "command";
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
