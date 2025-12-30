import axios from 'axios'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import apiUrl from '../connections/ApiConnection'
import type Fruta from '../models/Fruta'
import Menu from './Menu'

export default function ListaPage() {
  const [frutas, setFrutas] = useState<Fruta[]>([])
  const navigate = useNavigate()

  function listar() {
    axios.get(`${apiUrl}/frutas/`).then((result) => setFrutas(result.data))
  }

  function editar(id: number) {
    navigate(`/frutas/edicao/${id}`)
  }

  function excluir(id: number) {
    axios.delete(`${apiUrl}/frutas/${id}`).then((_) => listar())
  }

  useEffect(() => {
    listar()
  }, [])

  return (
    <>
      <Menu />
      <main>
        <h1>Lista de Frutas</h1>
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Cor da Casca</th>
              <th>Cor da Polpa</th>
              <th colSpan={2}></th>
            </tr>
          </thead>
          <tbody>
            {frutas.map((fruta) => (
              <tr key={fruta.id}>
                <td>{fruta.nome}</td>
                <td>{fruta.casca}</td>
                <td>{fruta.polpa}</td>
                <td>
                  <button onClick={() => editar(fruta.id)}>Editar</button>
                  <button onClick={() => excluir(fruta.id)}>Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </>
  )
}
