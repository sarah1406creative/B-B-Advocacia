import React from 'react';

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface TeamMember {
  name: string;
  role: string;
  oab?: string;
  image: string;
}

// Augment window to recognize the Typebot functions injected in HTML
declare global {
  interface Window {
    openTypebot: () => void;
    initTypebot: () => void;
  }
}