

// import { useState } from "react";
// import "./Geoprocessamento.css";

// export default function Geoprocessamento() {
//   const [modalImg, setModalImg] = useState(null);

//   const cards = [
//     {
//       id: 1,
//       title: "Doceria Manaíra",
//       desc: "Análise espacial para definir o local ideal de uma doceria em Manaíra, João Pessoa, considerando acessos, fluxo de pessoas e distância de concorrentes. Utilizei técnicas como Buffer, União, Dissolver, com dados do IBGE, garantindo localização estratégica e competitiva.",
//       img: "https://media.licdn.com/dms/image/v2/D4D22AQFgJkUfK08Yog/feedshare-shrink_1280/B4DZXNjKBgHkAk-/0/1742910301706?e=1762387200&v=beta&t=YXL49CZQzusYNi51Rk3ClCUdXfnVHdMcsOFPpW9gCYo",
//     },
//     {
//       id: 2,
//       title: "Análise Espacial",
//       desc: "Analise Topográfica de Nova Friburgo cortando duas camadas e definindo o SRC, gerando um Modelo Digital de Elevação com sombreamento. Não é que parece uma Capivara. ",
//       img: "https://media.licdn.com/dms/image/v2/D4D22AQHBe-lO94u9DA/feedshare-shrink_800/B4DZWMDkRcHYAg-/0/1741811501870?e=1762387200&v=beta&t=V32QHAf1QYcTW__JSQRQc0KjeKFc49aik9-oYl5lBaQ",
//     },
//     {
//       id: 3,
//       title: "Mapa Qualitativo",
//       desc: "Mapa qualitativo ou mapa categprizado. Tematizando, especializando variáveis textuais e nominais..",
//       img: "https://media.licdn.com/dms/image/v2/D4D22AQEyu1e6khbTbQ/feedshare-shrink_800/B4DZVJw6fxHYAk-/0/1740699316026?e=1762387200&v=beta&t=XYPW9pEWISakyv3UFoFUvKWwmcRP_3MW0dfgh7XYgCo",
//     },
//     {
//       id: 4,
//       title: "Analise Topográfica",
//       desc: "Analise topográfica, curva de nível, mapa em 3D e com uso de imagens satélites e para finalizar corte transversal do terreno.",
//       img: "https://media.licdn.com/dms/image/v2/D4D22AQFfiJP6_n9xDA/feedshare-shrink_1280/B4DZWRvGOSHAAo-/0/1741906798335?e=1762387200&v=beta&t=m4aLeNYwElp46FvJXxsdcU3gWjVorR2r38EuXx6XmRg",
//     },
//     {
//       id: 5,
//       title: "Correção Radiométrica",
//       desc: "Correção Radiométrica com DOS, de imagens satélite, usando o plugin SCP. Apesar de tanto o Landsat, Copernicus e Inpe, já disponibilizar a imagem corrigida, temos que saber corrigir, caso a imagem não esteja com a esta correção aplicada!",
//       img: "https://media.licdn.com/dms/image/v2/D4D22AQHbJTged-kblQ/feedshare-shrink_2048_1536/B4DZYXmPKkHwAo-/0/1744152623356?e=1762387200&v=beta&t=bExKthJITABohrT8P55DqHcsKszKyIpsmRah4ncFZGw",
//     },
//     {
//       id: 6,
//       title: "Recorte",
//       desc: "Peguei as camadas no site do INPE Cbers4A, empilhei as camadas das bandas, criei um mosaico, mesclei as bandas vermelha, azule e verde e realizei a fusão. Como as imagens satélites são pesadas, fiz um recorte defini o SRC da utm zona sul. Ou seja, foram várias etapas para conseguir um recorte da imagem para melhorar a resolução da imagem e a partir dela, realizar o Geoprocessamento. E ai esta meu recorte de Cajazeira na Paraíba.",
//       img: "https://media.licdn.com/dms/image/v2/D4D22AQFRKhU9AMFIZg/feedshare-shrink_800/B4DZYiMZj5HsAg-/0/1744330400566?e=1762387200&v=beta&t=Z-McJnyCj-kfr8wNbQ_k9OgrfjXqaHfhqGF_53KUf7I",
//     },
//   ];

//   return (
//     <>
//       <div className="qgis-container">
//         <p>Especializei-me em Geoprocessamento em 2013, embora não tenha atuado na área naquele período. Atualmente, estou cursando Ciência de Dados Geográficos e me atualizando frente às diversas transformações que ocorreram nos últimos anos nesse campo.

// Abaixo, apresento alguns exercícios práticos realizados durante a pós-graduação.</p>
        

//         <div className="cards-grid">
//           {cards.map((card) => (
//             <div key={card.id} className={`card card${card.id}`}>
//               <img
//                 src={card.img}
//                 alt={card.title}
//                 onClick={() => setModalImg(card.img)}
//               />
//               <h3>{card.title}</h3>
//               <p>{card.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Modal apenas com a imagem */}
//       {modalImg && (
//         <div className="modal-overlay" onClick={() => setModalImg(null)}>
//           <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//             <img src={modalImg} alt="Mapa" />
//             <button onClick={() => setModalImg(null)}>Fechar</button>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }



import { useRef, useState } from "react";
import "./Geoprocessamento.css";
import doceria from "../assets/doceria.jpg";
import nova_fraiburgo from "../assets/nova_fraiburgo.jpg";
import qualitativo from "../assets/qualitativo.jpg";
import mapa_3d from "../assets/mapa_3d.jpg";
import correcao from "../assets/correcao.jpg";
import cajazeira from "../assets/cajazeira.jpg";

export default function Geoprocessamento() {
  const [modalImg, setModalImg] = useState(null);
  const [centerIndex, setCenterIndex] = useState(0);
  const carouselRef = useRef(null);


  const cards = [
    {
      id: 1,
      title: "Doceria Manaíra",
      desc: "Análise espacial para definir o local ideal de uma doceria em Manaíra, João Pessoa, considerando acessos, fluxo de pessoas e distância de concorrentes. Utilizei técnicas como Buffer, União, Dissolver, com dados do IBGE, garantindo localização estratégica e competitiva.",
      img: doceria,
    },
    {
      id: 2,
      title: "Análise Espacial",
      desc: "Analise Topográfica de Nova Friburgo cortando duas camadas e definindo o SRC, gerando um Modelo Digital de Elevação com sombreamento. Não é que parece uma Capivara.",
      img: nova_fraiburgo,
    },
    {
      id: 3,
      title: "Mapa Qualitativo",
      desc: "Mapa qualitativo ou mapa categorizado. Tematizando e especializando variáveis textuais e nominais.",
      img: qualitativo,
    },
    {
      id: 4,
      title: "Análise Topográfica",
      desc: "Análise topográfica, curva de nível, mapa em 3D e uso de imagens satélites. Finalizado com corte transversal do terreno.",
      img: mapa_3d,
    },
    {
      id: 5,
      title: "Correção Radiométrica",
      desc: "Correção Radiométrica com DOS de imagens satélite, usando o plugin SCP. Mesmo com Landsat e Copernicus oferecendo imagens corrigidas, é essencial saber aplicar manualmente.",
      img: correcao,
    },
    {
      id: 6,
      title: "Recorte",
      desc: "Imagens CBERS4A do INPE: empilhamento, mosaico, fusão e recorte com definição de SRC UTM zona sul. Resultado: recorte de Cajazeira-PB com melhor resolução.",
      img: cajazeira,
    },
  ];

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: direction * 350,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <div className="geo-container">
        <h6>
          Especializei-me em Geoprocessamento em 2013, embora não tenha atuado
          na área naquele período. Atualmente, estou cursando Ciência de Dados
          Geográficos e me atualizando frente às diversas transformações que
          ocorreram nos últimos anos nesse campo. Abaixo, apresento alguns
          exercícios práticos realizados durante a pós-graduação.
        </h6>

        <div className="carousel-wrapper">
          <button className="arrow left" onClick={() => scrollCarousel(-1)}>
            &#10094;
          </button>

          <div className="cards-carousel" ref={carouselRef}>
            {cards.map((card) => (
              <div
                key={card.id}
                className={`card card${card.id}`}
                onClick={() => setModalImg(card.img)}
              >
                <img src={card.img} alt={card.title} />
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>

          <button className="arrow right" onClick={() => scrollCarousel(1)}>
            &#10095;
          </button>
        </div>
      </div>

      
      {modalImg && (
        <div className="modal-overlay" onClick={() => setModalImg(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={modalImg} alt="Mapa ampliado" />
            <button onClick={() => setModalImg(null)}>Fechar</button>
          </div>
        </div>
      )}
    </>
  );
}
