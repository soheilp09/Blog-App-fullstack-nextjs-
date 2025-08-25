function FileInpout({
  type = "text",
  label,
  name,
  value,
  dir = "rtl",
  onChange,
  isRequired,
  className,
}) {
  return (
    <div className="input flex items-center w-full">
      <label htmlFor={name} className="text-primary-600  w-1/3 ">
        {label}
        {isRequired && <span className="text-primary-600"> *</span>}
      </label>
      <input
        type={type}
        name={name}
        id={name}
        dir={dir}
        className={`w-2/3 ${
          dir === "ltr" ? "text-left" : "text-right"
        } ${className}`}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
export default FileInpout;