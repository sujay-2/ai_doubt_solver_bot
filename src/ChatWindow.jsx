import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState, useEffect } from "react";
import { ScaleLoader } from "react-spinners";

function ChatWindow() {
  const {
    prompt,
    setPrompt,
    reply,
    setReply,
    currThreadId,
    setPrevChats,
    setNewChat,
  } = useContext(MyContext);

  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const getReply = async () => {
    setLoading(true);
    setNewChat(false);

    const options = {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: prompt,
        threadId: currThreadId,
      }),
    };

    try {
      const response = await fetch("http://localhost:8080/api/chat", options);
      const res = await response.json();
      setReply(res.reply);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    if (prompt && reply) {
      setPrevChats((prev) => [
        ...prev,
        { role: "user", content: prompt },
        { role: "assistant", content: reply },
      ]);
    }
    setPrompt("");
  }, [reply]);

  return (
    <div className="container-fluid vh-100 d-flex flex-column bg-dark text-light p-0">

      {/* NAVBAR */}
      <div className="d-flex justify-content-between align-items-center px-3 py-2 border-bottom border-secondary">
        <h5 className="mb-0 fw-bold">
          NRiGPT <i className="fa-solid fa-chevron-down"></i>
        </h5>

        <div
          className="rounded-circle bg-secondary d-flex align-items-center justify-content-center"
          style={{ width: "40px", height: "40px", cursor: "pointer" }}
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className="fa-solid fa-user"></i>
        </div>
      </div>

      {/* DROPDOWN */}
      {isOpen && (
        <div
          className="position-absolute bg-dark border border-secondary rounded shadow"
          style={{ top: "60px", right: "20px", zIndex: 1000 }}
        >
          <div className="px-3 py-2 border-bottom border-secondary">
            <i className="fa-solid fa-gear me-2"></i> Settings
          </div>
          <div className="px-3 py-2 border-bottom border-secondary">
            <i className="fa-solid fa-cloud-arrow-up me-2"></i> Upgrade plan
          </div>
          <div className="px-3 py-2">
            <i className="fa-solid fa-arrow-right-from-bracket me-2"></i> Log out
          </div>
        </div>
      )}

      {/* CHAT AREA */}
      <div className="flex-grow-1 overflow-auto">
        <Chat />
      </div>

      {/* LOADER */}
      <div className="text-center py-2">
        <ScaleLoader color="#ffffff" loading={loading} />
      </div>

      {/* INPUT BOX */}
      <div className="p-3 border-top border-secondary">
        <div className="input-group">
          <input
            className="form-control bg-dark text-light border-secondary"
            placeholder="Ask anything..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => (e.key === "Enter" ? getReply() : null)}
          />
          <button className="btn btn-primary" onClick={getReply}>
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </div>

        <small className="text-secondary d-block mt-2 text-center">
          Check important info. See Cookie Preferences.
        </small>
      </div>
    </div>
  );
}

export default ChatWindow;