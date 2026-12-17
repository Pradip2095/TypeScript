export let appname: string = "Calculatror";

export function add(a: number, b: number): number {
    return (a + b);
}

export class Formatter{
    
    static toUpperCase(str:string):string{
        return str.toUpperCase();
    }
}