import React from 'react';
import { FaUserShield, FaCrown } from 'react-icons/fa';

const messages = [
  {
    id: 1,
    user: 'janallemar',
    text: 'wtf',
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  {
    id: 2,
    user: 'janallemar',
    text: 'i just won upgrader and its not giving me my item',
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  {
    id: 3,
    user: 'NotTerry',
    text: "Did you click off of the pop up? If you did it'll auto sell it for you with +5%.",
    avatar: 'https://i.pravatar.cc/150?img=3',
    role: 'mod',
  },
  {
    id: 4,
    user: 'janallemar',
    text: 'no i think its lag or something',
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  {
    id: 5,
    user: 'janallemar',
    text: 'oh i got it',
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  {
    id: 6,
    user: 'ZergsRustBandit',
    text: 'Tomorrow I get to cf :)',
    avatar: 'https://i.pravatar.cc/150?img=8',
    rank: 'gold',
  },
];

const ChatSidebar = () => {
  return (
    <aside className="chat-sidebar">
      <div className="chat-header">
        <h3>Live Chat</h3>
        <span className="online-count">35 Online</span>
      </div>
      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className="message">
            <div className="avatar">
              <img src={msg.avatar} alt="user" />
            </div>
            <div className="msg-content">
              <div className="username">
                {msg.role === 'mod' && <FaUserShield color="#0095ff" />}
                {msg.rank === 'gold' && <FaCrown color="gold" />}
                {msg.user}
              </div>
              <div className="text">{msg.text}</div>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default ChatSidebar;
