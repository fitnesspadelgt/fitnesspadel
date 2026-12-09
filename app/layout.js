import Script from 'next/script';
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
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1162462573150161');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1162462573150161&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}
