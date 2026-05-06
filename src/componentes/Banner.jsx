import dog from "../assets/adestramento.jpg"

function Bunner({site, texto}) {
    return(
        <>
            <p>Texto principal do {site} </p>
            <img src={dog} alt={texto} />
        </>
    )
}

export default Bunner