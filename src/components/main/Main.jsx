import CardFilme from "../cardFilme/CardFilme";
import s from "./main.module.scss";

const Main = () => {
  return (
    <main className={s.main}>
      <h1>🎬 Filmes em Cartaz</h1>
      <section>
        <CardFilme
          src="https://br.web.img2.acsta.net/pictures/23/05/08/10/29/0695770.jpg"
          alt="Imagem de capa do filme Oppenheimer"
          titulo="Oppenheimer"
          descricao="A história do criador da bomba atômica."
        />
        <CardFilme
          src="https://br.web.img2.acsta.net/c_310_420/pictures/23/06/21/21/10/1335465.jpg"
          alt="Imagem de capa do filme Barbie"
          titulo="Barbie"
          descricao="Uma aventura divertida no mundo real e no mundo cor-de-rosa."
        />
        <CardFilme
          src="https://upload.wikimedia.org/wikipedia/pt/1/14/Spide-Man_Poster.jpg"
          alt="Imagem de capa do filme Homem-Aranha"
          titulo="Homem-Aranha"
          descricao="Universos colidem e heróis se unem!"
        />
        <CardFilme
          src="https://upload.wikimedia.org/wikipedia/pt/b/b0/Avatar-Teaser-Poster.jpg"
          alt="Imagem de capa do filme Avatar"
          titulo="Avatar: O Caminho da Água"
          descricao="Jake Sully e Ney'tiri formaram uma família e fazem de tudo para permanecerem juntos."
        />
        <CardFilme
          src="https://play-lh.googleusercontent.com/A2WKHeSDcUv6Ti5npRyJ5JFUaDqvpwuhjqxMSuD-Zr3CIHdIefHD1-_hmSUkID5YJYM"
          alt="Imagem de capa do filme As tartarugas-ninjas"
          titulo="As Tartarugas-ninjas"
          descricao="4 irmãos tartarugas se juntam para salvar a cidade do destruidor..."
        />
        <CardFilme
          src="https://ingresso-a.akamaihd.net/prd/img/movie/a-forja-o-poder-da-transformacao/af623e40-b2c6-459e-ab40-db71808757ea.webp"
          alt="Imagem de capa do filme A Forja"
          titulo="A Forja – O Poder Da Transformação"
          descricao="Um ano depois de encerrar o ensino médio, o jovem Isaías Wright não tem planos para o futuro e é desafiado por sua mãe solo e um empresário de s..."
        />
                <CardFilme
          src="https://image.tmdb.org/t/p/w600_and_h900_face/jZKI3qetwVjfLUyus6b2NPc7OWT.jpg"
          alt="Imagem de capa do filme TimeCop"
          titulo="Timecop: O Guardião do Tempo"
          descricao="Mataram a esposa dele há dez anos. Ainda há tempo para salvá-la. O assassinato é para sempre... até agora."
        />
                <CardFilme
          src="https://image.tmdb.org/t/p/w600_and_h900_face/tqZo6J2Hl7nAEVtSSr1fgKssKIH.jpg"
          alt="Imagem de capa do filme Prenda-me se for capaz"
          titulo="Prenda-Me se For Capaz"
          descricao="A história real de um verdadeiro impostor."
        />

      </section>
    </main>
  );
};

export default Main;