import styles from "./about.module.css";

export default function About() {
    return (
        <main className={styles.container}>
            <section className={styles.content}>
                <h1 className={styles.title}>Sobre o BlogDev</h1>
                <p className={styles.subtitle}>
                    Um espaço simples para estudar, testar ideias e compartilhar conteúdo sobre desenvolvimento.
                </p>

                <div className={styles.textBlock}>
                    <h2>O que você encontra aqui</h2>
                    <p>
                        Este projeto foi criado com foco em prática: consumir APIs, trabalhar com rotas,
                        componetização em React e estilização com CSS Modules. Os textos, imagens e dados
                        podem ser facilmente trocados por você conforme o blog for evoluindo.
                    </p>
                </div>

                <div className={styles.textBlock}>
                    <h2>Sobre quem desenvolveu</h2>
                    <p>
                    Sou um desenvolvedor em constante evolução, movido pela curiosidade de entender como as coisas funcionam e pela vontade de transformar ideias em experiências digitais reais. Minha jornada na programação é guiada pelo aprendizado contínuo e pela prática constante, sempre buscando evoluir minhas habilidades tanto no desenvolvimento quanto na forma de pensar soluções.

Tenho grande interesse em desenvolvimento front-end, especialmente utilizando tecnologias modernas como React, onde consigo unir lógica, organização de código e criatividade visual para construir interfaces funcionais e agradáveis. Gosto de trabalhar com APIs, componentização e organização de projetos, buscando sempre escrever código limpo e escalável.

Uma das coisas que mais me motiva é ver um projeto ganhar vida: desde a estrutura inicial, passando pela integração com dados reais, até a construção de uma interface que realmente funcione para quem usa. Projetos como aplicações de blog, sistemas com busca dinâmica e interfaces interativas fazem parte do meu processo de aprendizado e crescimento.

Mais do que apenas aprender ferramentas, procuro entender os conceitos por trás do desenvolvimento moderno — como arquitetura de aplicações, experiência do usuário e boas práticas de código. Cada projeto que construo é também uma oportunidade de experimentar, errar, melhorar e evoluir como desenvolvedor.

Meu objetivo é continuar aprofundando meus conhecimentos, enfrentar desafios cada vez mais complexos e contribuir para a criação de aplicações que sejam úteis, bem construídas e tecnicamente sólidas.
                    </p>
                </div>

                <div className={styles.textBlock}>
                    <h2>Objetivo do projeto</h2>
                    <p>
                        O principal objetivo é aprender e experimentar novas ideias. Sinta-se à vontade para alterar cores,
                        fontes, layout e conteúdo para deixar esta página com a sua cara.
                    </p>
                </div>
            </section>
        </main>
    );
}
