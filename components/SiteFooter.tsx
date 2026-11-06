import React from 'react';
import { Container } from './Container';

export const SiteFooter: React.FC = () => (
  <footer className="border-t border-gray-200 bg-white">
    <Container className="flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
      <p className="text-sm text-gray-600">© {new Date().getFullYear()} Ferhan Sahin. All rights reserved.</p>
      <div className="flex items-center gap-4 text-sm">
        <a href="#privacy" className="text-gray-600 hover:text-gray-900">Privacy</a>
        <a href="#terms" className="text-gray-600 hover:text-gray-900">Terms</a>
      </div>
    </Container>
  </footer>
);
