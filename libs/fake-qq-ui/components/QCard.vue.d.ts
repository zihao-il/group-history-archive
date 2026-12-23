import { QMessageProps } from '../lib/QMessageProps';
type __VLS_Props = QMessageProps & {
    title: string;
    desc?: string;
    cover?: string;
    icon?: string;
    source?: string;
    sourceIcon?: string;
    href?: string;
    layout?: 'horizontal' | 'vertical';
};
declare const __VLS_export: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    click: (event: MouseEvent) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClick?: ((event: MouseEvent) => any) | undefined;
}>, {
    source: string;
    desc: string;
    href: string;
    cover: string;
    icon: string;
    sourceIcon: string;
    layout: "horizontal" | "vertical";
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
