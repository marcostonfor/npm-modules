export declare class _PrismExtension {
    private static highlight;
    constructor();
    static highlighting(): {
        type: string;
        regex: RegExp;
        replace: (_match: string, lang: string, code: string) => string;
    };
}
