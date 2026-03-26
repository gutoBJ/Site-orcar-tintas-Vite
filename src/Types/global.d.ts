import { Produto } from "./Produto"

declare global {
  interface Window {
    listaProdutos: Produto[]
  }
}

export {}