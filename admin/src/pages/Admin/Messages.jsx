import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-toastify";

const Messages = () => {
  const { aToken, backendUrl, getMessageCount } = useContext(AdminContext);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${backendUrl}/api/contact/list`, {
        headers: { aToken },
      });
      if (data.success) {
        setMessages(data.messages);
        if (data.messages.length > 0) setSelected(data.messages[0]);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error loading messages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (aToken) fetchMessages();
  }, [aToken]);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this message?")) return;
    try {
      const { data } = await axios.delete(`${backendUrl}/api/contact/delete/${id}`, {
        headers: { aToken },
      });
      if (data.success) {
        toast.success(data.message);
        setMessages((prev) => prev.filter((m) => m._id !== id));
        if (selected && selected._id === id) setSelected(null);
        if (getMessageCount) getMessageCount();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete message.");
    }
  };

  const markAsRead = async (id) => {
    try {
      const { data } = await axios.put(`${backendUrl}/api/contact/read/${id}`, {}, { headers: { aToken } });
      if (data.success) {
        setMessages((prev) => prev.map((m) => (m._id === id ? { ...m, read: true, readAt: data.messageData?.readAt || new Date() } : m)));
        if (selected && selected._id === id) setSelected((s) => ({ ...s, read: true, readAt: data.messageData?.readAt || new Date() }));
        if (getMessageCount) getMessageCount();
        toast.success("Marked as read");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to mark as read.");
    }
  };

  const selectMessage = async (msg) => {
    setSelected(msg);
    if (!msg.read) {
      await markAsRead(msg._id);
    }
  };

  // Helper function to build direct Gmail web compose URL
  const getGmailUrl = (email, subject = "") => {
    const encodedSubject = encodeURIComponent(`Re: ${subject || "Inquiry"}`);
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodedSubject}`;
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading messages...</div>;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">User Messages</h1>
        <div className="flex items-center gap-3">
          <button onClick={fetchMessages} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-lg">
            Refresh
          </button>
          <div className="text-sm text-gray-500">Total: <span className="font-semibold">{messages.length}</span></div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border overflow-hidden grid grid-cols-1 lg:grid-cols-3">
        {/* Left: List */}
        <div className="p-4 border-r max-h-[70vh] overflow-y-auto">
          <div className="space-y-3">
            {messages.map((m) => {
              const isNew = (Date.now() - new Date(m.date).getTime()) < 1000 * 60 * 60 * 24; // 24h
              return (
                <div
                  key={m._id}
                  className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition ${selected && selected._id === m._id ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                  onClick={() => selectMessage(m)}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm ${m.read ? 'bg-gray-300' : 'bg-blue-600'}`}>
                    {m.fullName ? m.fullName.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="truncate">
                        <p className="text-sm font-semibold text-gray-800 truncate">{m.fullName}</p>
                        <p className="text-xs text-gray-500 truncate">{m.subject || 'No subject'}</p>
                      </div>
                      <div className="text-xs text-gray-400 text-right">
                        <div>{new Date(m.date).toLocaleDateString()}</div>
                        {!m.read && <div className="text-[10px] mt-1 inline-block bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Unread</div>}
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mt-2 truncate">{m.message}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <a
                        className="text-xs text-blue-600 hover:underline font-medium"
                        href={getGmailUrl(m.email, m.subject)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Reply
                      </a>
                      {m.phone && <a className="text-xs text-gray-500 hover:underline" href={`tel:${m.phone}`}>Call</a>}
                      {isNew && <span className="ml-2 text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full">New</span>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Detail */}
        <div className="lg:col-span-2 p-6">
          {!selected ? (
            <div className="text-center text-gray-500">Select a message to view details</div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{selected.fullName}</h2>
                  <div className="text-sm text-gray-500">{selected.email} {selected.phone && <>• {selected.phone}</>}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-400">{new Date(selected.date).toLocaleString()}</div>
                  {!selected.read && <div className="mt-2 text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full inline-block">Unread</div>}
                </div>
              </div>

              {selected.subject && <div className="text-sm font-semibold text-indigo-600">{selected.subject}</div>}

              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 text-gray-700 leading-relaxed">
                {selected.message}
              </div>

              <div className="flex items-center gap-3 justify-end">
                {!selected.read && (
                  <button onClick={() => markAsRead(selected._id)} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition">
                    Mark as read
                  </button>
                )}
                
                {/* Gmail Direct Link */}
                <a
                  href={getGmailUrl(selected.email, selected.subject)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg text-sm font-medium transition"
                >
                  Reply ✉️
                </a>

                <button onClick={() => handleDelete(selected._id)} className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-sm border border-rose-100 transition">
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;