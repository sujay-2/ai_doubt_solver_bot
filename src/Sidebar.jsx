import { useContext, useEffect } from "react";
import { MyContext } from "./MyContext.jsx";
import { v1 as uuidv1 } from "uuid";

function Sidebar() {
  const {
    allThreads,
    setAllThreads,
    currThreadId,
    setNewChat,
    setPrompt,
    setReply,
    setCurrThreadId,
    setPrevChats,
  } = useContext(MyContext);

  const getAllThreads = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/thread");
      const res = await response.json();

      const filteredData = res.map((thread) => ({
        threadId: thread.threadId,
        title: thread.title,
      }));

      setAllThreads(filteredData);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getAllThreads();
  }, [currThreadId]);

  const createNewChat = () => {
    setNewChat(true);
    setPrompt("");
    setReply(null);
    setCurrThreadId(uuidv1());
    setPrevChats([]);
  };

  const changeThread = async (newThreadId) => {
    setCurrThreadId(newThreadId);

    try {
      const response = await fetch(
        `http://localhost:8080/api/thread/${newThreadId}`,
      );
      const res = await response.json();

      setPrevChats(res);
      setNewChat(false);
      setReply(null);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteThread = async (threadId) => {
    try {
      await fetch(`http://localhost:8080/api/thread/${threadId}`, {
        method: "DELETE",
      });

      setAllThreads((prev) => prev.filter((t) => t.threadId !== threadId));

      if (threadId === currThreadId) {
        createNewChat();
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div
      className="d-flex flex-column bg-dark text-light vh-100 border-end border-secondary"
      style={{ width: "280px" }}
    >
      {/* NEW CHAT BUTTON */}
      <div className="p-3 border-bottom border-secondary">
        <button
          className="btn btn-outline-light w-100 d-flex align-items-center justify-content-between"
          onClick={createNewChat}
        >
          <span>New Chat</span>
          <i className="fa-solid fa-pen-to-square"></i>
        </button>
      </div>

      {/* THREAD LIST */}
      <div className="flex-grow-1 overflow-auto p-2">
        {allThreads?.map((thread, idx) => (
          <div
            key={idx}
            className={`d-flex justify-content-between align-items-center p-2 mb-2 rounded sidebar-item ${
              thread.threadId === currThreadId ? "bg-secondary" : "bg-dark"
            }`}
            style={{ cursor: "pointer" }}
            onClick={() => changeThread(thread.threadId)}
          >
            <span className="text-truncate" style={{ maxWidth: "180px" }}>
              {thread.title}
            </span>

            <i
              className="fa-solid fa-trash text-danger"
              style={{ fontSize: "14px" }}
              onClick={(e) => {
                e.stopPropagation();
                deleteThread(thread.threadId);
              }}
            ></i>
          </div>
        ))}
      </div>

      {/* FOOTER */}
      <div className="p-3 border-top border-secondary text-center text-secondary small">
        Built with S<sup>3</sup>
      </div>
    </div>
  );
}

export default Sidebar;
