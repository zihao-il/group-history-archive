import { default as QTagColors } from '../lib/QTagColors';
import { default as QTagCustomize } from '../lib/QTagCustomize';
type __VLS_Props = {
    self?: boolean;
    name: string;
    avatar?: string;
    tag?: string;
    tagColor?: QTagColors | keyof typeof QTagColors | QTagCustomize;
    isBot?: boolean;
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
    self: boolean;
    avatar: string;
    tag: string;
    tagColor: "sage_green" | "red" | "orange" | "purple" | "blue" | "grey" | QTagCustomize | QTagColors;
    isBot: boolean;
    src: string;
    fileSize: string;
    maxWidth: string;
    maxHeight: string;
    poster: string;
    duration: string | number;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
