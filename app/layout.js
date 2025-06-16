import ClientLayout from "./clientLayout";

function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Grin</title>
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}

export default Layout;
