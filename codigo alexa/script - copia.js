window.onload = () => {
  const mensaje = document.querySelector('.mensaje');
  const texto = mensaje.innerHTML;
  mensaje.innerHTML = '';
  let i = 0;

  const escribir = () => {
    if (i < texto.length) {
      mensaje.innerHTML += texto.charAt(i);
      i++;
      setTimeout(escribir, 40);
    }
  };

  escribir();
};
