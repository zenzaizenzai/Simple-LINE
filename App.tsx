import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { MessageList } from './pages/MessageList';
import { ChatRoom } from './pages/ChatRoom';
import { Friends } from './pages/Friends';
import { Photos } from './pages/Photos';
import { Groups } from './pages/Groups';
import { Medical } from './pages/Medical';
import { AppRoute } from './types';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-2xl overflow-hidden font-medium">
        <Routes>
          <Route path={AppRoute.HOME} element={<Home />} />
          <Route path={AppRoute.MESSAGES} element={<MessageList />} />
          <Route path={AppRoute.CHAT} element={<ChatRoom />} />
          <Route path={AppRoute.FRIENDS} element={<Friends />} />
          <Route path={AppRoute.PHOTOS} element={<Photos />} />
          <Route path={AppRoute.GROUPS} element={<Groups />} />
          <Route path={AppRoute.MEDICAL} element={<Medical />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;
