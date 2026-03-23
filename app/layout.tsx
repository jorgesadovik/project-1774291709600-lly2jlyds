import type { ReactNode } from 'react';
import './globals.css';

export const metadata = {
  title: 'Meu Site',
  description: 'Um site simples e bonito',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
}
