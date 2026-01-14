function ImagemComSom({ imagem, som, texto }) {
  const tocarSom = () => {
    const audio = new Audio(som)
    audio.play()
  }

  return (
    <div style={{ textAlign: 'center' }}>
      <img
        src={imagem}
        alt={texto}
        onClick={tocarSom}
        style={{ width: '200px', cursor: 'pointer' }}
      />
      <p>{texto}</p>
    </div>
  )
}

export default ImagemComSom