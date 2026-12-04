import { useState, useEffect } from 'react';

function Review() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const variantNumber = 1; // <-- ЗАМІНИ НА СВІЙ НОМЕР У ЖУРНАЛІ ГРУПИ

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${variantNumber}/comments`)
      .then((res) => res.json())
      .then((data) => {
        setComments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching reviews:', err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="content-section">
      <h2>EMPLOYERS' REVIEWS</h2>
      {loading ? (
        <p>Loading reviews...</p>
      ) : (
        <div className="reviews-list">
          {comments.map((comment) => (
            <div key={comment.id} className="comment-card">
              <h4>{comment.name} ({comment.email})</h4>
              <p>{comment.body}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Review;