import { useState, useEffect } from "react";

const PhotoGallery = () => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const PHOTOS_PER_PAGE = 12;

  const getData = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://jsonplaceholder.typicode.com/photos");
      if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
      const data = await res.json();
      setPhotos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const paginated = photos.slice((page - 1) * PHOTOS_PER_PAGE, page * PHOTOS_PER_PAGE);
  const totalPages = Math.ceil(photos.length / PHOTOS_PER_PAGE);

  return (
    <div style={styles.root}>
      <style>{css}</style>

      <header style={styles.header}>
        <div style={styles.headerInner}>
          <span style={styles.tag}>JSONPlaceholder API</span>
          <h1 style={styles.title}>Photo Gallery</h1>
          {!loading && !error && (
            <p style={styles.subtitle}>{photos.length.toLocaleString()} photos fetched</p>
          )}
        </div>
      </header>

      <main style={styles.main}>
        {loading && (
          <div style={styles.centerBox}>
            <div className="spinner" />
            <p style={styles.loadingText}>Fetching photos…</p>
          </div>
        )}

        {error && (
          <div style={styles.errorBox}>
            <span style={styles.errorIcon}>⚠</span>
            <p style={styles.errorMsg}>{error}</p>
            <button style={styles.retryBtn} onClick={getData}>Retry</button>
          </div>
        )}

        {!loading && !error && (
          <>
            <div style={styles.grid}>
              {paginated.map((photo, i) => (
                <div
                  key={photo.id}
                  className="card"
                  style={{ animationDelay: `${i * 35}ms` }}
                >
                  <div style={styles.imgWrap}>
                    <img
                      src={photo.thumbnailUrl}
                      alt={photo.title}
                      style={styles.img}
                      loading="lazy"
                    />
                    <div style={styles.overlay}>
                      <span style={styles.albumBadge}>Album {photo.albumId}</span>
                    </div>
                  </div>
                  <div style={styles.cardBody}>
                    <p style={styles.cardTitle}>{photo.title}</p>
                    <span style={styles.photoId}>#{photo.id}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.pagination}>
              <button
                style={{ ...styles.pageBtn, ...(page === 1 ? styles.pageBtnDisabled : {}) }}
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                ← Prev
              </button>
              <span style={styles.pageInfo}>
                Page <strong>{page}</strong> of <strong>{totalPages}</strong>
              </span>
              <button
                style={{ ...styles.pageBtn, ...(page === totalPages ? styles.pageBtnDisabled : {}) }}
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                Next →
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

const styles = {
  root: {
    minHeight: "100vh",
    background: "#0a0a0f",
    color: "#e8e8f0",
    fontFamily: "'Syne', 'DM Sans', sans-serif",
  },
  header: {
    borderBottom: "1px solid #1e1e2e",
    padding: "2.5rem 2rem 2rem",
    background: "linear-gradient(180deg, #12121f 0%, #0a0a0f 100%)",
  },
  headerInner: {
    maxWidth: 1200,
    margin: "0 auto",
  },
  tag: {
    fontSize: "0.7rem",
    fontWeight: 700,
    letterSpacing: "0.18em",
    textTransform: "uppercase",
    color: "#7c6af7",
    background: "rgba(124,106,247,0.12)",
    padding: "3px 10px",
    borderRadius: 20,
    border: "1px solid rgba(124,106,247,0.25)",
  },
  title: {
    margin: "0.6rem 0 0.3rem",
    fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    background: "linear-gradient(135deg, #fff 30%, #7c6af7)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },
  subtitle: {
    margin: 0,
    fontSize: "0.9rem",
    color: "#6b6b85",
  },
  main: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: "2rem",
  },
  centerBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    minHeight: 300,
    gap: 16,
  },
  loadingText: {
    color: "#6b6b85",
    fontSize: "0.95rem",
    letterSpacing: "0.05em",
  },
  errorBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 12,
    padding: "3rem",
    background: "rgba(255,70,70,0.06)",
    border: "1px solid rgba(255,70,70,0.2)",
    borderRadius: 16,
    marginTop: "4rem",
  },
  errorIcon: { fontSize: "2rem" },
  errorMsg: { color: "#ff7070", margin: 0 },
  retryBtn: {
    padding: "8px 22px",
    borderRadius: 8,
    border: "1px solid rgba(255,100,100,0.3)",
    background: "rgba(255,70,70,0.1)",
    color: "#ff9090",
    cursor: "pointer",
    fontWeight: 600,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))",
    gap: "1.2rem",
  },
  imgWrap: {
    position: "relative",
    overflow: "hidden",
    borderRadius: "10px 10px 0 0",
    background: "#13131f",
    aspectRatio: "1",
  },
  img: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
    transition: "transform 0.4s ease",
  },
  overlay: {
    position: "absolute",
    top: 8,
    right: 8,
  },
  albumBadge: {
    fontSize: "0.65rem",
    fontWeight: 700,
    letterSpacing: "0.1em",
    background: "rgba(0,0,0,0.65)",
    color: "#9d93ff",
    padding: "3px 8px",
    borderRadius: 20,
    backdropFilter: "blur(6px)",
  },
  cardBody: {
    padding: "0.75rem 0.9rem",
    background: "#111120",
    borderRadius: "0 0 10px 10px",
    borderTop: "1px solid #1a1a2e",
  },
  cardTitle: {
    margin: "0 0 6px",
    fontSize: "0.78rem",
    color: "#b0b0c8",
    display: "-webkit-box",
    WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    lineHeight: 1.4,
    textTransform: "capitalize",
  },
  photoId: {
    fontSize: "0.68rem",
    color: "#3d3d5c",
    fontWeight: 600,
  },
  pagination: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1.5rem",
    marginTop: "3rem",
    padding: "1.5rem 0",
    borderTop: "1px solid #1a1a2e",
  },
  pageBtn: {
    padding: "9px 22px",
    borderRadius: 10,
    border: "1px solid #2a2a40",
    background: "#13131f",
    color: "#c0c0d8",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "0.85rem",
    transition: "all 0.2s",
  },
  pageBtnDisabled: {
    opacity: 0.35,
    cursor: "not-allowed",
  },
  pageInfo: {
    fontSize: "0.85rem",
    color: "#6b6b85",
    minWidth: 120,
    textAlign: "center",
  },
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;600&display=swap');

  .card {
    border-radius: 12px;
    border: 1px solid #1a1a2e;
    overflow: hidden;
    background: #111120;
    transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
    animation: fadeUp 0.45s ease both;
  }
  .card:hover {
    transform: translateY(-4px);
    border-color: rgba(124,106,247,0.35);
    box-shadow: 0 12px 32px rgba(0,0,0,0.45), 0 0 0 1px rgba(124,106,247,0.15);
  }
  .card:hover img {
    transform: scale(1.06);
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .spinner {
    width: 36px; height: 36px;
    border: 3px solid #1e1e30;
    border-top-color: #7c6af7;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
`;

export default PhotoGallery;
