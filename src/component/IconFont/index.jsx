import "@/assets/iconfont";

function IconFont({ icon, className, ...other }) {
  return (
    <svg className={`icon ${className}`} {...other} aria-hidden="true">
      <use style={{ width: "100%", height: "100%" }} xlinkHref={icon}></use>
    </svg>
  );
}

export default IconFont;
