export interface WebActions{
    click(element:string):void;
    getText(element:string): string;
    isVisible(element:string): boolean;
}