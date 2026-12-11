export const DrawActionBtn: React.FC<{ children: string, id: string, checked?: boolean, type?: string }> = async ({ children, id, type = 'radio', ...props }) => {
  return <label className="drawOpt">
    <input type={type} name="drawActions" id={id} hidden {...props} />
    <span>{children}</span>
  </label>
}