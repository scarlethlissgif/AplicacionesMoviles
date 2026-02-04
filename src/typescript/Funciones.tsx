

export const Funciones = () => {
    //Funciones return
    const sumar=(): number => {
        //llamr funcion void
        mensaje();
        return 1 + 2;
    }

    //funciones con parametros
    const multiplicar = (num1: number, num2: number): number => {
        return num1 * num2;
    }

    //Funciones void 
    const mensaje= () => {
        console.log("Hola segundo sistema")
    }
    return (
        <div>
            <h3>Funciones</h3>
            <span>El resultado de la suma es: {sumar()} </span>
            <br />
            <span> El resultado de la Multiplicacion es: {multiplicar(7,2)} </span>
            
        </div>
    )
}
