import { useEffect, useState } from 'react'

const EMAIL = 'danilocarlosprado@gmail.com'
const UPDATED = '13 de dezembro de 2026'

function useRoute() {
  const get = () => window.location.hash.replace('#', '') || '/'
  const [route, setRoute] = useState(get)
  useEffect(() => {
    const on = () => { setRoute(get()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

function Nav() {
  return (
    <header className="nav">
      <a className="brand" href="#/">Booki</a>
      <nav>
        <a href="#/privacidade">Privacidade</a>
        <a href="#/termos">Termos</a>
        <a href={`mailto:${EMAIL}`}>Contato</a>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <span>Booki · {new Date().getFullYear()}</span>
      <span className="links">
        <a href="#/privacidade">Política de Privacidade</a>
        <a href="#/termos">Termos de Uso</a>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </span>
    </footer>
  )
}

function Phone({ children, tone }) {
  return <div className={`phone ${tone}`}><div className="phone-screen">{children}</div></div>
}

function Home() {
  const notes = [
    ['', '#686059'],
    ['', '#8a6d6a'],
    ['', '#8a6d6a'],
    ['', '#655a7c'],
    ['', '#566e6a'],
  ]
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Booki</h1>
          <p className="lead">Dois cantos para o que você quer guardar: notas rápidas de um lado, diário do outro.</p>
          <p>Anote uma ideia em segundos, ou pare um instante e registre o dia com uma foto. Tudo em um app leve, de cores suaves e sem pressa.</p>
          <div className="cta">
            <a className="btn" href={`mailto:${EMAIL}`}>Falar com o suporte</a>
            <a className="btn ghost" href="#/privacidade">Ler a política de privacidade</a>
          </div>
        </div>
        <div className="hero-phones" aria-hidden="true">
          <Phone tone="dark">
            <div className="search">pesquisar conteudo de notas</div>
            {notes.map(([t, c], i) => (
              <div className="note" style={{ background: c }} key={i}>
                <strong>{t}</strong>
                <small>last visualized - 2026-12-13</small>
              </div>
            ))}
          </Phone>
          <Phone tone="olive">
            <div className="search">pesquisar conteudo de notas</div>
            <div className="diary">
              <span className="date"></span>
              <div className="diary-cap"><strong>Lore ipsum</strong><small>TITLE</small></div>
            </div>
            <div className="dots"><i /><i /><i className="on" /><i /><i /></div>
          </Phone>
        </div>
      </section>

      <section className="sides">
        <article className="side notes-side">
          <h2>Notas rápidas</h2>
          <p>Cartões coloridos, um toque para abrir, uma busca para achar qualquer coisa que você escreveu. Pensado para quando a ideia não pode esperar.</p>
        </article>
        <article className="side diary-side">
          <h2>Diário</h2>
          <p>Um dia por cartão, com foto e um texto curto. Deslize para revisitar o que você viveu, uma data de cada vez.</p>
        </article>
      </section>

      <section className="about">
        <h2>Sobre o projeto</h2>
        <p>Booki é um aplicativo independente, criado por uma pessoa só. Ele não tem anúncios e não exige conta para ser usado. O desenvolvimento é apoiado por doações voluntárias de quem gosta do app, e nenhuma funcionalidade depende delas.</p>
      </section>

      <section className="support" id="suporte">
        <h2>Suporte</h2>
        <p>Dúvidas, problemas ou sugestões? Escreva para:</p>
        <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </section>
    </>
  )
}

function Doc({ title, children }) {
  return (
    <main className="doc">
      <a className="back" href="#/">Voltar</a>
      <h1>{title}</h1>
      <p className="muted">Última atualização: {UPDATED}</p>
      {children}
    </main>
  )
}

function Privacy() {
  return (
    <Doc title="Política de Privacidade">
      <p>Esta política explica como o Booki trata os seus dados. Em resumo: coletamos o mínimo possível.</p>
      <h2>Dados que você cria</h2>
      <p>Suas notas, textos de diário e fotos são conteúdo seu. Eles ficam armazenados no seu próprio dispositivo e não são enviados aos nossos servidores nem lidos por nós.</p>
      <h2>Fotos e permissões</h2>
      <p>O app só acessa a galeria ou a câmera quando você escolhe adicionar uma imagem a uma entrada do diário.</p>
      <h2>Doações</h2>
      <p>As doações são voluntárias e feitas por meio de uma plataforma de pagamento de terceiros, como a Google Play. Os dados de pagamento são tratados por essa plataforma, segundo as políticas dela. Nós não recebemos nem armazenamos números de cartão.</p>
      <h2>Dados básicos de uso</h2>
      <p>Podemos receber informações técnicas anônimas, como relatórios de falhas, para corrigir erros. Elas não identificam você. Não vendemos nem compartilhamos dados pessoais para publicidade.</p>
      <h2>Seus direitos</h2>
      <p>Conforme a LGPD (Lei nº 13.709/2018), você pode pedir informações, correção ou exclusão de dados que tenhamos sobre você. Como o conteúdo fica no seu dispositivo, você também pode apagá-lo a qualquer momento desinstalando o app ou excluindo as entradas.</p>
      <h2>Contato</h2>
      <p>Para qualquer questão sobre privacidade: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
    </Doc>
  )
}

function Terms() {
  return (
    <Doc title="Termos de Uso">
      <p>Ao usar o Booki, você concorda com estes termos.</p>
      <h2>O serviço</h2>
      <p>O Booki é um aplicativo de notas rápidas e diário pessoal, oferecido como está, sem garantia de funcionamento ininterrupto ou livre de erros.</p>
      <h2>Doações voluntárias</h2>
      <p>O app pode oferecer a opção de doar para apoiar o desenvolvimento. As doações são totalmente voluntárias, não dão acesso a vantagens exclusivas e, em regra, não são reembolsáveis, ressalvados os direitos previstos em lei e as regras da plataforma de pagamento.</p>
      <h2>Seu conteúdo</h2>
      <p>O que você escreve e fotografa continua sendo seu. Você é responsável por manter cópias do que considera importante, já que os dados ficam no seu dispositivo e podem ser perdidos se ele for formatado, perdido ou danificado.</p>
      <h2>Uso adequado</h2>
      <p>Você concorda em não usar o app para fins ilegais nem tentar copiar, alterar ou comprometer o seu funcionamento.</p>
      <h2>Limitação de responsabilidade</h2>
      <p>Na medida permitida pela lei, não nos responsabilizamos por perdas de dados ou danos decorrentes do uso do app.</p>
      <h2>Mudanças</h2>
      <p>Estes termos podem ser atualizados. A data no topo da página indica a versão mais recente.</p>
      <h2>Contato</h2>
      <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
    </Doc>
  )
}

export default function App() {
  const route = useRoute()
  return (
    <>
      <Nav />
      {route === '/privacidade' ? <Privacy /> : route === '/termos' ? <Terms /> : <Home />}
      <Footer />
    </>
  )
}
