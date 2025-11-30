import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children }) => {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Study Assistant - AI-Powered Learning Platform</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
        <link href="/static/style.css" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{__html: `
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  dark: {
                    900: '#0a0a0a',
                    800: '#121212',
                    700: '#1a1a1a',
                    600: '#242424',
                    500: '#2d2d2d',
                    400: '#3d3d3d'
                  },
                  accent: {
                    green: '#22c55e',
                    greenHover: '#16a34a',
                    greenDark: '#15803d',
                    red: '#ef4444',
                    blue: '#3b82f6',
                    purple: '#8b5cf6',
                    orange: '#f97316',
                    pink: '#ec4899'
                  }
                }
              }
            }
          }
        `}} />
      </head>
      <body class="bg-dark-900 text-gray-100 font-sans antialiased">
        {children}
      </body>
    </html>
  )
})
