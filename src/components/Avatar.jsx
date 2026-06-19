import defaultImage from "../assets/blank.png";
// import { useAuth } from "../hooks/use-auth";

export default function Avatar({ className = "h-10", src }) {
  // "h-10" is the default value for parameter className, if no value is passed in, it will be used as the default value
  const defaultClass = "rounded-full aspect-square";
  const classes = defaultClass + " " + className;
  // const { openFile } = useAuth();
  return (
    <img
      src={src || defaultImage}
      alt="user"
      className={classes}
      // onClick={openFile}
    />
  );
}
