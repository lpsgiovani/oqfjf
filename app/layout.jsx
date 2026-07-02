import './globals.css';

export const metadata = {
  title: "O Que Fazer em JF - Em Breve",
  description: "A resposta para 'o que vamos fazer hoje?' está mudando. Entre na lista de espera para o novo portal do O Que Fazer em JF.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/assets/favicon/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/favicon/favicon-16x16.png" />
        <link rel="manifest" href="/assets/favicon/site.webmanifest" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Corben:wght@400;700&family=Plus+Jakarta+Sans:wght@400;500;700;800&family=Outfit:wght@400;600;700;800;900&family=Staatliches&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body text-ink min-h-screen flex flex-col selection:bg-retro-pink selection:text-ink relative overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
