
import React, { useContext, useState, useEffect } from "react";
import { MyContext } from "./MyContext";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

function Chat() {
  const { newChat, prevChats, reply } = useContext(MyContext);
  const [latestReply, setLatestReply] = useState(null);

  useEffect(() => {
    if (reply === null) {
      setLatestReply(null);
      return;
    }

    if (!prevChats?.length) return;

    const content = reply.split(" ");
    let idx = 0;

    const interval = setInterval(() => {
      setLatestReply(content.slice(0, idx + 1).join(" "));
      idx++;
      if (idx >= content.length) clearInterval(interval);
    }, 40);

    return () => clearInterval(interval);
  }, [prevChats, reply]);

  return (
    <div className="container-fluid vh-100 d-flex flex-column bg-dark text-light">
      {newChat && (
        <div className="text-center mt-5">
          <h1 className="fw-bold">AI Doubt Solver</h1>
          <p className="text-secondary">
            Ask your programming or college doubts
          </p>
        </div>
      )}

      <div className="flex-grow-1 overflow-auto p-4">
        {prevChats?.slice(0, -1).map((chat, idx) => (
          <div
            key={idx}
            className={`d-flex mb-3 ${
              chat.role === "user"
                ? "justify-content-end"
                : "justify-content-start"
            }`}
          >
            <div
              className={`p-3 rounded shadow ${
                chat.role === "user" ? "bg-primary text-white" : "bg-secondary"
              }`}
              style={{ maxWidth: "70%" }}
            >
              {chat.role === "user" ? (
                <p className="mb-0">{chat.content}</p>
              ) : (
                <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                  {chat.content}
                </ReactMarkdown>
              )}
            </div>
          </div>
        ))}

        {prevChats.length > 0 && (
          <div className="d-flex justify-content-start mb-3">
            <div
              className="bg-secondary p-3 rounded shadow"
              style={{ maxWidth: "70%" }}
            >
              <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                {latestReply === null
                  ? prevChats[prevChats.length - 1].content
                  : latestReply}
              </ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Chat;
