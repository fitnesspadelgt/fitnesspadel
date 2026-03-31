import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: 'Fitness Pádel — Entrenamiento personalizado de pádel',
  description: 'Planes de entrenamiento de pádel personalizados de 3 meses. Físico + Táctico. Diseñados por especialistas en rendimiento deportivo. Desde 44€.',
  openGraph: {
    title: 'Fitness Pádel — Tu plan de pádel a medida',
    description: 'Planes de entrenamiento personalizados de 3 meses para pádel. Físico + Táctico.',
    url: 'https://www.fitness-padel.com',
    siteName: 'Fitness Pádel',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/logo.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
