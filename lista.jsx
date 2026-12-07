function Lista(props) {
    return (
        <section className="lista">
            <h2>Tecnologias estudadas</h2>

            <ul>
                {props.itens.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </section>
    );
}

export default Lista;