import Head from "next/head";

export default function Home() {
  return (
    <div className="container">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Registro de usuarios</title>
      </Head>
      <body className="table">
        <form action="evalua1.php" method="post">
          <table border={1} align="center">
            <tbody>
              <tr>
                <td colSpan={2} align="center">CAPTURA TUS DATOS</td>
              </tr>
              <tr>
                <td>Nombre(s):</td>
                <td><input type="text" name="nombre" /></td>
              </tr>
              <tr>
                <td>Apellido paterno:</td>
                <td><input type="text" name="apellido" /></td>
              </tr>
              <tr>
                <td>Apellido materno:</td>
                <td><input type="text" name="apellido_materno" /></td>
              </tr>
              <tr>
                <td colSpan={2} align="center"><input type="submit" value="ACEPTAR" /></td>
              </tr>
            </tbody>
          </table>
        </form>
      </body>
    </div>

  );
}
