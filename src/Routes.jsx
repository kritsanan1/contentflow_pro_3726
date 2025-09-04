import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ContentCalendar from './pages/content-calendar';
import UploadPosts from './pages/upload-posts';
import ConnectSocials from './pages/connect-socials';
import AccountSettings from './pages/account-settings';
import SocialMessagesInbox from './pages/social-messages-inbox';
import SocialCommentsManagement from './pages/social-comments-management';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AccountSettings />} />
        <Route path="/content-calendar" element={<ContentCalendar />} />
        <Route path="/upload-posts" element={<UploadPosts />} />
        <Route path="/connect-socials" element={<ConnectSocials />} />
        <Route path="/account-settings" element={<AccountSettings />} />
        <Route path="/social-messages-inbox" element={<SocialMessagesInbox />} />
        <Route path="/social-comments-management" element={<SocialCommentsManagement />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
