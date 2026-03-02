import { useEffect, useState } from "react"
import CardPost from "../Card";
import styles from "./CardContainer.module.css"
export default function CardContainer() {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        fetch("https://dev.to/api/articles")
        .then(response => response.json())
        .then(dados => setPosts(dados))
    }, [])

    return(
        <div className={styles.container}>
            {posts.map((post) => (
                <CardPost
                    key={post.id}
                    post={post}
                />
            ))}
        </div>
    )
}