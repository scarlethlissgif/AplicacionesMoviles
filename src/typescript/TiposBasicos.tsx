//rafc - componentes react

export const TiposBasicos = () => {
    //codigo typescript
    //cadena - string
    //let nombre:string | number = "Scarleth";
    //nombre=22;

    //Tipos de datos -  arreglos
    const poderes: string[] = ["veloicidad", "volar", "invisbilidad"];
    //agregar elementos en el arreglo
    poderes.push("fuerza")


    const nombre: string = "Scarleth";
    const edad: number = 22;
    const donanteOrganos: boolean = true
    return (
        <div className="mt-2">
            <h3>Tipos Basicos</h3>
            {nombre},{edad},{donanteOrganos ? "donante" : "no donante"}
            <br />
            {poderes.join(",")}

        </div>
    )
}

