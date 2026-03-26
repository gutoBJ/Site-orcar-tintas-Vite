interface Props {
  title: string
}

export default function PageTitle({ title }: Props) {
  document.title = `${title} - Paints`
  return null
}