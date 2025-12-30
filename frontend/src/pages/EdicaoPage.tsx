import axios from 'axios'
import { useEffect, useState, type ChangeEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Menu from './Menu'
import apiUrl from '../connections/ApiConnection'

export default function EdicaoPage() {
  const [id, setId] = useState(0)
  const [nome, setNome] = useState('')
  const [casca, setCasca] = useState('')
  const [polpa, setPolpa] = useState('')
  const navigate = useNavigate()
  const params = useParams()

  function handleNome(event: ChangeEvent<HTMLInputElement>) {
    setNome(event.target.value)
  }

  function handleCasca(event: ChangeEvent<HTMLInputElement>) {
    setCasca(event.target.value)
  }

  function handlePolpa(event: ChangeEvent<HTMLInputElement>) {
    setPolpa(event.target.value)
  }

  function inserir() {
    axios.post(`${apiUrl}/frutas/`, { nome, casca, polpa }).then((_) => navigate('/frutas/lista'))
  }

  function atualizar() {
    axios
      .put(`${apiUrl}/frutas/${id}`, { nome, casca, polpa })
      .then((_) => navigate('/frutas/lista'))
  }

  function salvar() {
    id === 0 ? inserir() : atualizar()
  }

  useEffect(() => {
    if (params.id) {
      const frutaId = Number(params.id)
      setId(frutaId)
      axios.get(`${apiUrl}/frutas/${frutaId}`).then((result) => {
        setNome(result.data.nome)
        setCasca(result.data.casca)
        setPolpa(result.data.polpa)
      })
    }
  }, [])

  return (
    <>
      <Menu />
      <main>
        <h1>Edição de Fruta</h1>
        <div className="row">
          <label htmlFor="nome">Nome</label>
          <input id="nome" value={nome} onChange={handleNome} />
        </div>
        <div className="row">
          <label htmlFor="casca">Cor da casca</label>
          <input id="casca" value={casca} onChange={handleCasca} />
        </div>
        <div className="row">
          <label htmlFor="polpa">Cor da polpa</label>
          <input id="polpa" value={polpa} onChange={handlePolpa} />
        </div>
        <button onClick={salvar}>Salvar</button>
      </main>
    </>
  )
}
