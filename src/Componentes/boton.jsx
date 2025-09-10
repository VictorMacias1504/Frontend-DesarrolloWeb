function Boton() {
        const manejarClick = () => {
            alert("¡Haz dado clic en el botón!");
        };

        return <button onClick={manejarClick}>Haz clic</button>;
    }   
export default Boton;