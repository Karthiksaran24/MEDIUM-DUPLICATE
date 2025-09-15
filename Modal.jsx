export default function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;  // hides modal when not needed

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <button onClick={onClose}>X</button>
        {children || (
          <>
            <h3>Create an account to start writing</h3>
            <button className="btn">Sign up with Google</button>
            <button className="btn">Sign up with Facebook</button>
            <button className="btn">Sign up with Email</button>
          </>
        )}
      </div>
    </div>
  );
}
