import './App.css'

function App() {
  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">My First Website</p>

        <h1>你好，我是 Ningjie</h1>

        <p className="intro">
          这是我亲手部署上线的第一个网页。我正在学习如何运行项目、使用 GitHub，并把网站发布到互联网上。
        </p>

        <div className="actions">
          <a href="mailto:your-email@example.com" className="button">
            联系我
          </a>
          <a href="https://github.com/" className="link" target="_blank">
            查看 GitHub
          </a>
        </div>
      </section>

      <section className="grid">
        <article>
          <h2>我正在学习</h2>
          <p>VS Code、Node.js、Git、GitHub、Vercel 和网页部署流程。</p>
        </article>

        <article>
          <h2>我的目标</h2>
          <p>学会描述需求，让 AI 帮我写代码，同时自己能运行、修改和发布项目。</p>
        </article>

        <article>
          <h2>下一步</h2>
          <p>继续做小项目，熟悉网页结构、样式修改和线上更新流程。</p>
        </article>
      </section>
    </main>
  )
}

export default App