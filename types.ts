import React from 'react';

export interface ImageItem {
  id: number;
  src: string;
  alt: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ElementType;
}