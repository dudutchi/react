import ImagemComSom from './ImagemComSom'

function App() {
  return (
    <div>
      <h1>Animais</h1>

      <ImagemComSom
        imagem="/dog.png"
        som="/dog-bark.mp3"
        texto="Cachorro"
      />

      <ImagemComSom
        imagem="/cat.jpg"
        som="/meow.mp3"
        texto="Gato"
      />
    </div>
  )
}

export default App