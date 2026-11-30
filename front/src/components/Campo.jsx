// Un campo de formulario: etiqueta + control + mensaje de error si lo hay.
// "como" puede ser "input" (por defecto), "textarea" o "select".
export default function Campo({
  etiqueta,
  nombre,
  tipo = "text",
  como = "input",
  valor,
  onChange,
  error,
  children,
  ...resto
}) {
  const propiedades = {
    name: nombre,
    value: valor,
    onChange,
    className: error ? "invalido" : "",
    ...resto,
  }

  return (
    <label className="campo">
      <span>{etiqueta}</span>
      {como === "input" && <input type={tipo} {...propiedades} />}
      {como === "textarea" && <textarea {...propiedades} />}
      {como === "select" && <select {...propiedades}>{children}</select>}
      {error && <small className="error">{error}</small>}
    </label>
  )
}
