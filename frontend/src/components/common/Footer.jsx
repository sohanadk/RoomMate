export const Footer = () => {
  return (
    <footer className="bg-primary mt-4">
      <div className="container-fluid p-4 text-white d-flex justify-content-between align-items-center">
        <span>Developed by Sohan Adhikari</span>
        <a 
          href="https://github.com/sohanadhikari" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-white fs-4"
        >
          <i className="bi bi-github"></i>
        </a>
      </div>
    </footer>
  );
};
