export class user{
    constructor(
        public email: string,
        public id: string,
        private _token: string,
        private _expirationdate: Date
    ){}

    
    get token(){
        if(!this._expirationdate ||  new Date() > this._expirationdate){
            return null
        }
        return this._token
    }
}