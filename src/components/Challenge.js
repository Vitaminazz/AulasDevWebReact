const Challenge = () => {
    const Valores = {
        Valor1: 5,
        Valor2: 50
    };
    return (
        <div>
            <p>Comp. para o desafio da aula</p>
            <p>Valor 1: {Valores.Valor1}</p>
            <p>Valor 2: {Valores.Valor2}</p>
            <button onClick={() => {console.log(`A soma é: ${Valores.Valor1 + Valores.Valor2}`)
            window.alert(`A soma deu ${Valores.Valor1 + Valores.Valor2}`)}}
            >
                Calcular Soma
            </button>
        </div>
    )
};
export default Challenge;