//rafc - componentes react
//crear un interface que define la estructura del objeto persona
interface Persona{
    nombreCompleto: string;
    edad: number;
    direccion:Direccion;
}
interface Direccion{
        pais: string;
        ciudad: string;
        casaNumero:number;
    }

export const Interface = () => {
    //crear objeto
    const persona: Persona={ 
    nombreCompleto: "Vivi",
    edad:22,
    direccion:{
        pais:"Ecuador",
        ciudad: "Quito",
        casaNumero: 365
    }
    }

    return (
        <div>
            <h3>Interface</h3>
            {JSON.stringify(persona)}
        </div>
    )
}
