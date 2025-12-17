import { FaCrown, FaUserShield } from 'react-icons/fa';

const messages = [
  {
    id: 1,
    user: 'janallemar',
    text: 'wtf',
    avatar: 'https://i.pravatar.cc/100?img=5',
  },
  {
    id: 2,
    user: 'janallemar',
    text: 'i just won upgrader and its not giving me my item',
    avatar: 'https://i.pravatar.cc/100?img=5',
  },
  {
    id: 3,
    user: 'NotTerry',
    text: "Did you click off of the pop up? If you did it'll auto sell it for you with +5% and you'll receive the balance automatically.",
    avatar: 'https://i.pravatar.cc/100?img=32',
    role: 'mod',
  },
  {
    id: 4,
    user: 'janallemar',
    text: 'no i think its lag or something bc when i try to upgrade again it says game active',
    avatar: 'https://i.pravatar.cc/100?img=5',
  },
  {
    id: 5,
    user: 'janallemar',
    text: 'oh i got it',
    avatar: 'https://i.pravatar.cc/100?img=5',
  },
  {
    id: 6,
    user: 'ZergsRustBandit',
    text: 'Tomorrow I get to cf :)',
    avatar: 'https://i.pravatar.cc/100?img=14',
    rank: 'gold',
  },
];

const ChatSidebar = () => {
  return (
    <aside className="chat-sidebar">
      <div className="chat-header">
        <h3>Live Chat</h3>
        <span className="online-count">
          <span className="dot" /> 35 online
        </span>
      </div>
      <div className="chat-messages">
        {messages.map((msg) => (
          <div key={msg.id} className="message">
            <div className="avatar">
              <img src={msg.avatar} alt={`${msg.user} avatar`} />
            </div>
            <div className="msg-content">
              <div className="username">
                {msg.role === 'mod' && <FaUserShield color="#53b2ff" />}
                {msg.rank === 'gold' && <FaCrown color="#f4c542" />}
                {msg.user}
              </div>
              <p className="text">{msg.text}</p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default ChatSidebar;
