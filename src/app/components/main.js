"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Crear from "./crear";

const pexelsApiKey = "rX0kijDztuw0BeMwqCZaYBz8aQynOZx46Ygu1Cx5AeAkvBx9UEfe0ibE";

const Card = ({ post, onLike }) => {
  const [showPostModal, setShowPostModal] = useState(false);
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleModal = () => {
    setShowPostModal(!showPostModal);
  };
  // el nuevo tipo de post "video" esta en la linea 58
  const handleVideoClick = () => {
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    // toggle de los videos (⌐■_■)
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying]);
  //codigo viejo:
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
        <i className="bi bi-three-dots"></i>
      </div>

      <div className="postContent">
        {post.type === "image" &&
          post.imgFeed && ( // tipo de post para imagenes
            <Image
              src={post.imgFeed}
              width={500}
              height={500}
              alt={post.description}
              className="Post"
            />
          )}
        {post.type === "video" && ( // tipo de post para videos, tiene el req opcional (～￣▽￣)～
          <div
            onClick={handleVideoClick}
            style={{ position: "relative", cursor: "pointer" }}
          >
            <video
              ref={videoRef}
              src={post.videoUrl}
              className="Post"
              style={{ maxWidth: "100%", height: "auto" }}
              loop
            />
            {!isPlaying && (
              <div className="play-icon-overlay">
                <i
                  className="bi bi-play-fill"
                  style={{ fontSize: "5rem", color: "white" }}
                ></i>
              </div>
            )}
          </div>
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
        <div className="postLikes">{post.likes} Me gusta</div>
      </div>

      {showPostModal && (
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
                      alt={post.description}
                      className="img-fluid rounded"
                      style={{ maxWidth: "100%", height: "auto" }}
                    />
                  </div>
                )}
                <div className="d-flex align-items-start mt-3">
                  <Image
                    src="/img/dolarTodayPfp.png"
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
  const [posts, setPosts] = useState([]);
  const [query, setQuery] = useState("programming");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalLikes, setTotalLikes] = useState(0);

  useEffect(() => {
    const fetchPexelsData = async () => {
      setLoading(true); // gestion del estado de carga y errores
      setError(null);

      try {
        // se utiliza Promise.all para hacer las dos peticiones a la API (imágenes y videos) al mismo tiempo. Esto támbien es más eficiente que hacerlas una después de la otra.
        const [imageRes, videoRes] = await Promise.all([
          fetch(`https://api.pexels.com/v1/search?query=${query}`, {
            headers: { Authorization: pexelsApiKey },
          }),
          fetch(`https://api.pexels.com/videos/search?query=${query}`, {
            headers: { Authorization: pexelsApiKey },
          }),
        ]);

        if (!imageRes.ok || !videoRes.ok) {
          // aqui se empieza a procesar la respuesta (imagen y video) para el render
          throw new Error("Failed to fetch data from Pexels API");
        }

        const imageData = await imageRes.json();
        const videoData = await videoRes.json();

        const imagePosts = imageData.photos.map((p) => ({
          //aqui esta el mapeo para los post con una imagen
          id: p.id,
          nameAccount: p.photographer,
          profileImg: "/img/dolarTodayPfp.png",
          description: p.alt,
          imgFeed: p.src.original,
          likes: Math.floor(Math.random() * 1000),
          isLiked: false,
          type: "image",
        }));

        const videoPosts = videoData.videos.map((v) => ({
          // map de los post con un video
          id: v.id,
          nameAccount: v.user.name,
          profileImg: "/img/dolarTodayPfp.png",
          description: `Video by ${v.user.name}`, // descripcion extra para que haya un comentario en el post
          videoUrl: v.video_files[0].link,
          likes: Math.floor(Math.random() * 1000),
          isLiked: false,
          type: "video",
        }));
        // queria que se pudieran ver los post de las imagenes y videos de forma aleatoria:
        const combinedData = [...imagePosts, ...videoPosts].sort(
          () => 0.5 - Math.random()
        );
        setPosts(combinedData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }; // END procesamiento de la respuesta (imagen y video)

    if (query) {
      // el Hook vigila los cambios de "query" cuando se busca algo nuevo ejecutando la funcion "fetchPexelsData"
      fetchPexelsData();
    }
  }, [query]);

  const handleLike = (postId) => {
    const updatedPosts = posts.map((post) => {
      if (post.id === postId) {
        if (post.isLiked) {
          setTotalLikes(totalLikes - 1);
        } else {
          setTotalLikes(totalLikes + 1);
        }
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked,
        };
      }
      return post;
    });
    setPosts(updatedPosts);
  };

  const handleSearch = (newQuery) => {
    if (newQuery && newQuery.trim() !== "") {
      setQuery(newQuery);
    }
  };

  return (
    <main>
      <Crear onSearch={handleSearch} initialQuery={query} />
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {!loading &&
        !error &&
        (posts.length > 0 ? (
          posts.map((post) => (
            <Card key={post.id} post={post} onLike={handleLike} />
          ))
        ) : (
          <div>
            <p>No hay nada aquí.</p>
          </div>
        ))}
      <div className="floating-button-container">
        <div className="floating-button">Para ti</div>
        <div className="likes-counter">{totalLikes}</div>
      </div>
    </main>
  );
}
