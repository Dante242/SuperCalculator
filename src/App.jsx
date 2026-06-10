
import {useState} from 'react';




const App = () => {


const[input, setInput] = useState('');

//handle click
//value= valor Un número por ejemplo...
//prev= valor  que agregaste osea el numero que se muestra en la pantalla de la calculadora
//setInput= función que actualiza el estado del input, es decir, el valor que se muestra en la pantalla de la calculadora
//cuando se hace clic en un botón, se llama a la función handleClick con el valor del botón como argumento. La función handleClick actualiza el estado del input concatenando el valor del botón al valor anterior (prev) utilizando la función setInput. Esto permite que el número o símbolo que se muestra en la pantalla de la calculadora se actualice cada vez que se hace clic en un botón.
const handleClick = (value) => {
  setInput((prev) => prev + value);
}

//handle clear
//Simple, cuando se click al botón se borrará todo el contenido del input, es decir, se restablecerá a una cadena vacía. Esto se logra utilizando la función setInput para actualizar el estado del input a una cadena vacía ("").
const handleClear =()  =>{
setInput("");
};

//handle delete
//Cuando se hace clic en el botón "DEL", se llama a la función handleDelete, que actualiza el estado del input eliminando el último carácter. Esto se logra utilizando la función slice para crear una nueva cadena que contiene todos los caracteres del input excepto el último.


const handleDelete = () => {
  setInput((prev) => prev.slice(0, -1));
};

//handle calculate
//Cuando se hace clic en el botón "=", se llama a la función handleCalculate, que evalúa la expresión matemática ingresada en el input utilizando la función eval. El resultado de la evaluación se convierte a una cadena y se establece como el nuevo valor del input utilizando la función setInput. Esto permite que el resultado de la operación matemática se muestre en la pantalla de la calculadora.
//eval es una función de JavaScript que evalúa una cadena de texto como código JavaScript. 
// En este caso, se utiliza para evaluar la expresión matemática ingresada en el input.
// Sin embargo, es importante tener en cuenta que el uso de eval puede ser peligroso 
// si se evalúan entradas no confiables, ya que puede ejecutar código malicioso.
// En este caso, se recomienda utilizar una biblioteca de análisis de expresiones matemáticas 
// segura en lugar de eval para evitar posibles vulnerabilidades de seguridad.
//To string muestra el resultado 

const handleCalculate = () => {
  try {
    setInput(eval(input).toString());
  }catch (error) {
    setInput("Error");
  }
};




  return (
    <div className="calculator-container">
      <div className="calculator">
      <div className="display">{input || "0"}</div>
      
      <div className="buttons">
        <button className="btn control" onClick={handleClear}>C</button>
        <button className="btn control" onClick={handleDelete}>DEL</button>
        <button className="btn operator" onClick={() => handleClick("%")}>%</button>
        <button className="btn operator" onClick={() => handleClick("/")}>/</button>

        <button className="btn" onClick={() => handleClick("7")}>7</button>
        <button className="btn" onClick={() => handleClick("8")}>8</button>
        <button className="btn" onClick={() => handleClick("9")}>9</button>
        <button className="btn operator" onClick={() => handleClick("*")}>x</button>

        <button className="btn" onClick={() => handleClick("4")}>4</button>
        <button className="btn" onClick={() => handleClick("5")}>5</button>
        <button className="btn" onClick={() => handleClick("6")}>6</button>
        <button className="btn operator" onClick={() => handleClick("-")}>-</button>

        <button className="btn" onClick={() => handleClick("1")}>1</button>
        <button className="btn" onClick={() => handleClick("2")}>2</button>
        <button className="btn" onClick={() => handleClick("3")}>3</button>
        <button className="btn operator" onClick={() => handleClick("+")}>+</button>

        <button className="btn zero" onClick={() => handleClick("0")}>0</button>
        <button className="btn" onClick={() => handleClick(".")}>.</button>
        <button className="btn equals" onClick={handleCalculate}>=</button>


        </div>
</div>
    </div>
  )
}

export default App
