export const FileOptBtn: React.FC<{ icon: string, text: string }> = ({ icon, text }) => (
  <button className="fileOpt">
    <span className="icon">{icon}</span>
    <span className="text">{text}</span>
  </button>
)