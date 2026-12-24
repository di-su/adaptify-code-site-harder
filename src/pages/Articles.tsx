import { Link } from 'react-router-dom'
import routes from '../routes.json'

const articles = routes.filter((route) => route.path.startsWith('/articles/'))

export default function Articles() {
  return (
    <>
      <h1>Articles</h1>
      {articles.map((article) => (
        <section className="card" key={article.path}>
          <h2><Link to={article.path}>{article.title}</Link></h2>
          <p>{article.description}</p>
        </section>
      ))}
    </>
  )
}
