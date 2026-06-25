import PropTypes from "prop-types";

const ResumeModal = ({ imageUrl, onClose }) => {
  ResumeModal.propTypes = {
    imageUrl: PropTypes.string,
    onClose: PropTypes.func,
  };
  return (
    <div className="resume-modal">
      <div className="modal-content">
        <span className="close" onClick={onClose}>
          &times;
        </span>
        <img src={imageUrl} alt="resume" />
      </div>
    </div>
  );
};

export default ResumeModal;
