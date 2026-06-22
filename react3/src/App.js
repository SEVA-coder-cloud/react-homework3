import './App.css';
import user from './user.json';        // ← убедись, что путь правильный
import Profile from './components/Profile';   // ← путь к твоему компоненту

function App() {
  return (
    <div className="App">
      <Profile
        username={user.username}
        tag={user.tag}
        location={user.location}
        avatar={user.avatar}
        stats={user.stats}
      />
    </div>
  );
}

export default App;