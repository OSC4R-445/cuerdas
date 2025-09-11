"use client";
import { useState } from "react"; // por alguna razon no me funciona el import sin los {}
import Image from "next/image";
import Crear from "./crear";

// vamos con el desafio 3
const Card = ({ post, onLike }) => {
  const [showPostModal, setShowPostModal] = useState(false); // para que se muestra el componente como un pop up usando una ventana modal de bootstrap al estar true :)

  // modal
  const handleModal = () => {
    //   if (showModal) {
    //     setShowModal(false);
    //   } else {
    //     setShowModal(true);
    // };
    setShowPostModal(!showPostModal);
  };

  return (
    <div className="card">
      <div className="postComment">
        <Image
          src={post.profileImg}
          width={50}
          height={50}
          alt={`Profile of ${post.nameAccount}`}
          className="pfpMain"
        />
        <div>
          <div>{post.nameAccount}</div>
          <p>{post.description}</p>
        </div>
        <div>
          <div>{post.timestamp}</div>
        </div>
        <i className="bi bi-three-dots"></i>
      </div>

      <div className="postContent">
        {post.imgFeed && (
          <Image
            src={post.imgFeed}
            width={500}
            height={500}
            alt={`Post from ${post.nameAccount}`}
            className="Post"
          />
        )}
      </div>

      <div className="postFooter">
        <h4
          style={{ cursor: "pointer" }}
          className={`bi ${post.isLiked ? "bi-heart-fill liked" : "bi-heart"}`}
          onClick={() => onLike(post.id)} 
        ></h4>
        <h4
          className="bi bi-chat-right"
          onClick={handleModal}
          style={{ cursor: "pointer" }}
        ></h4>
        <h4 className="bi bi-arrow-repeat"></h4>
        <h4 className="bi bi-send"></h4>
        <div className="postLikes">{post.likes}Me gusta</div>
      </div>
      {showPostModal && ( // amo a bootstrap, no me imagino haciendo el modal de 0 cuando ya llevo +50 lineas ┬┴┬┴┤(･_├┬┴┬┴
        <div className="modal" style={{ display: "block" }}>
          <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Respuesta</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleModal}
                ></button>
              </div>
              <div className="modal-body">
                {/* Publicación original dentro del modal */}
                <div className="d-flex align-items-start mb-3">
                  <Image
                    src={post.profileImg}
                    width={50}
                    height={50}
                    alt={`Profile of ${post.nameAccount}`}
                    className="pfpMain me-2"
                  />
                  <div className="flex-grow-1">
                    <p className="mb-0 fw-bold">{post.nameAccount}</p>
                    <p className="mb-0">{post.description}</p>
                  </div>
                </div>
                {post.imgFeed && (
                  <div className="mb-3">
                    <Image
                      src={post.imgFeed}
                      width={500}
                      height={500}
                      alt={`Post from ${post.nameAccount}`}
                      className="img-fluid rounded"
                      style={{ maxWidth: "100%", height: "auto" }}
                    />
                  </div>
                )}
                {/* Sección para responder */}
                <div className="d-flex align-items-start mt-3">
                  <Image
                    src="/img/pfp.png"
                    width={50}
                    height={50}
                    alt="pfp"
                    className="pfpMain"
                  />
                  <div className="d-flex flex-column flex-grow-1">
                    <p className="mb-2">
                      <span className="fw-bold">notmejiasavila</span> Responde a{" "}
                      <span className="text-primary">{post.nameAccount}</span>
                    </p>
                    <div className="input-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Cualquiera puede responder"
                      />
                      <button className="btn btn-primary" type="button">
                        Publicar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default function Main() {
  const estaLogueado = true;

  const [posts, setPosts] = useState([ // a incluir el useState para isLiked
    {
      nameAccount: "Dolar Today",
      profileImg: "/img/dolarTodayPfp.png",
      linkFeed: "https://.com/Posts/1",
      description: "dolartoday.com/que-s...",
      imgFeed: "/img/dolarTodayPost.png",
      likes: 125,
      timestamp: "3 min",
      id: 1,
      isLiked: false,
    },
    {
      nameAccount: "Real Lawfirm",
      profileImg: "/img/dolarTodayPfp.png",
      linkFeed: "https://.com/Posts/2",
      description: "We've settled over 2000 cases...",
      imgFeed: "/img/dolarTodayPost.png",
      likes: 30,
      timestamp: "10 min",
      id: 2,
      isLiked: false,
    },
    {
      nameAccount: "Dominos Pizza",
      profileImg: "/img/dolarTodayPfp.png",
      linkFeed: "https://.com/Posts/3",
      description: "placeholder",
      imgFeed: "/img/dolarTodayPost.png",
      likes: 12,
      timestamp: "12 min",
      id: 3,
      isLiked: false,
    },
    {
      nameAccount: "Duolingo",
      profileImg: "/img/dolarTodayPfp.png",
      linkFeed: "https://.com/Posts/4",
      description: "placeholder",
      imgFeed: "/img/dolarTodayPost.png",
      likes: 32,
      timestamp: "16 min",
      id: 4,
      isLiked: false,
    },
    {
      nameAccount: "McDonalds",
      profileImg: "/img/dolarTodayPfp.png",
      linkFeed: "https://.com/Posts/5",
      description: "placeholder",
      imgFeed: "/img/dolarTodayPost.png",
      likes: 40,
      timestamp: "19 min",
      id: 5,
      isLiked: false,
    },
    {
      nameAccount: "Sofias Burguer",
      profileImg: "/img/dolarTodayPfp.png",
      linkFeed: "https://.com/Posts/6",
      description: "placeholder",
      imgFeed: "/img/dolarTodayPost.png",
      likes: 82,
      timestamp: "23 min",
      id: 6,
      isLiked: false,
    },
    {
      nameAccount: "Dankests Pizzas",
      profileImg: "/img/dolarTodayPfp.png",
      linkFeed: "https://.com/Posts/7",
      description: "placeholder",
      imgFeed: "/img/dolarTodayPost.png",
      likes: 50,
      timestamp: "32 min",
      id: 7,
      isLiked: false,
    },
  ]);

  const [totalLikes, setTotalLikes] = useState(0); // Nuevo estado para el contador de likes

  const handleLike = (postId) => {
    // Encuentra el post y actualiza su estado de likes
    const updatedPosts = posts.map((post) => {
      if (post.id === postId) {
        // Incrementa o decrementa el contador total de likes
        if (post.isLiked) {
          setTotalLikes(totalLikes - 1);
        } else {
          setTotalLikes(totalLikes + 1);
        }
        return {
          ...post, // los "..." Copian todas las propiedades del objeto post
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked, // Alterna el estado de isLiked
        };
      }
      return post;
    });

    setPosts(updatedPosts);
  };

  return (
    <main>
      <Crear />
      {estaLogueado &&
        posts.map((post) => (
          // Pasar la función handleLike como prop callback
          <Card key={post.id} post={post} onLike={handleLike} />
        ))}
      <div className="floating-button-container">
        <div className="floating-button">Para ti</div>
        <div className="likes-counter">{totalLikes}</div>
      </div>
    </main>
  );
}
