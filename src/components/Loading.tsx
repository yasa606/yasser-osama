// React import is unused, so remove it
import './Loading.css';

const Loading = () => {
  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="loading-text">
          <h2>Yasser Osama</h2>
          <p>Loading Portfolio...</p>
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loading;
