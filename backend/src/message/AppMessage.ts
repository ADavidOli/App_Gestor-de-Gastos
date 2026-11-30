export class AppMessage extends Error {
    constructor (public statusCode: number, message:string){
        super(message);
        this.name = "AppMessage";
    }
}