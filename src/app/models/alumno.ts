export class Alumno {

    /* Constructor */
    constructor(
        private _nombre: string,
        private _apellido: string,
        private _fecha_nac: Date,
        private _email: string,
        private _nota_final: number
    ){}

    /* Getters y Setters */
    get nombre(): string { return this._nombre;}
    set nombre(nombre: string) {this._nombre = nombre;}

    get apellido(): string {return this._apellido;}
    set apellido(apellido: string) { this._apellido = apellido;}

    get fecha_nac(): Date {return this._fecha_nac;}
    set fecha_nac(fecha_nac: Date) {this._fecha_nac = fecha_nac;}

    get email(): string {return this._email;}
    set email(email: string) {this._email = email;}

    get nota_final(): number {return this._nota_final;}
    set nota_final(nota_final: number) {this._nota_final = nota_final; }

  
    /* Métodos  */
    public obtenAlias(): string {
        const letraNombre: string = this._nombre.charAt(0)
                                    .toUpperCase();
        const letraApellido: string = this._apellido.split(" ")
                                    .map(palabra => palabra.slice(0, 3))
                                    .join("")
                                    .toUpperCase();
        const anio: number = this._fecha_nac.getFullYear();
        return letraNombre + letraApellido + anio;
    }
}
