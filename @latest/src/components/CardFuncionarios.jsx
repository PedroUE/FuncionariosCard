import styles from './CardFuncionarios.module.css';

function CardFuncionarios({ image, nome, tipo }) {
    return (
        <div className={styles.card}>
            <img src={image} alt={nome} />
            <h2>{nome}</h2>
            <p>{tipo}</p>
        </div>
    );
}

export default CardFuncionarios;