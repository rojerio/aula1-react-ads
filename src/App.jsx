import Bunner from "./componentes/Banner"

const welcome = "hello world !!!"

function Number() {
  return (
    <>
      <h2>numeros primarios</h2>
    </>
  )
}

function Nome(props) {
  return (
    <>
      <h3>Boa noite {props.texto} !!!</h3>
      <p>Hoje é dia {props.dia}.</p>
    </>
  )
}

function App() {

  return (
    <>
      <h1> {welcome} </h1>
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facere, recusandae. Reiciendis optio cumque et corporis beatae! Eligendi pariatur, veritatis quaerat provident eveniet perferendis nobis placeat dicta vel tempore enim eos.</p>

      <Number/>
      <br />
      <Nome texto = "renan" dia = "terça" />
      <Nome texto = "pedro" dia = "05/05/2026"/>

      <Bunner site = "hello" texto="cachorro adestrado"/>

    </>
  )
}

export default App
