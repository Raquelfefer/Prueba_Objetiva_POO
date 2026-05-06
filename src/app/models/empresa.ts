import { DEFAULT_CURRENCY_CODE } from "@angular/core";
import { Convenio } from "./convenio";

export class Empresa {

    /* Constructor */
    constructor(
        private _nombre: string,
        private _num_empleados: number,
        private _convenios: Convenio[]
    ){}

    /* Getters y Setters */
    get nombre(): string { return this._nombre;}
    set nombre(nombre: string) {this._nombre = nombre;}

    get num_empleados(): number { return this._num_empleados;}
    set num_empleados(num_empleados: number) {this._num_empleados = num_empleados;}

    get convenio(): Convenio[] { return this._convenios;}
    set convenio(convenio: Convenio[]) {this._convenios = convenio;}

    /* Métodos */
    public listado_alumnos(): string[]{
        const alumnos: string[] = this._convenios.flatMap(conv => conv.alumnos.map(a => a.obtenAlias()));
        const nombres: string[] = [...new Set(alumnos)]; 
        return nombres;
    }

    public nota_media_alumnos(): string {
        const notas_finales: number[] = this._convenios.flatMap(conv => conv.alumnos.map(a => a.nota_final));
        const numero_alumnos: number = notas_finales.length;

        const suma_total = notas_finales.reduce((acc, nota) => acc + nota, 0);
        const nota_media: number = suma_total / numero_alumnos;
        
        if (nota_media < 5) return "Suspenso";
        if (nota_media < 7) return "Bien";    
        if (nota_media < 9) return "Notable"; 
        if (nota_media <= 10) return "Sobresaliente";
        
        return "Nota no válida";
    }

    public total_horas(): number{
        const horasTotales: number = this._convenios.filter(f => f.num_sesiones() >= 50)
                                    .map(conv => conv.num_horas)
                                    .reduce((horas, h) => horas + h, 0);
        return horasTotales;
    }
}

