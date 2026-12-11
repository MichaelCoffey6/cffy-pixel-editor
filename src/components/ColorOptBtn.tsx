export const ColorOptBtn: React.FC<{ color: string, checked?: boolean }> = ({ color, checked }) => {
  const props = checked ? { checked: '' } : {}
  
  return <label className="colorOpt" style={`--color: ${color} ` as React.CSSProperties}>
    <input type="radio" name="colorOpts" hidden {...props} />
    <div></div>
  </label>
}