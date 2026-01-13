import React from 'react';
import MainLayout from './MainLayout';

export default {
  title: 'Components/MainLayout',
  component: MainLayout,
};

export const Default = () => (
  <MainLayout>
    <div style={{ padding: 20 }}>Story: this is sample content inside MainLayout</div>
  </MainLayout>
);
